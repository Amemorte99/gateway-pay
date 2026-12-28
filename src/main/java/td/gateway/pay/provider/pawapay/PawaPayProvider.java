package td.gateway.pay.provider.pawapay;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.domain.PaymentType;
import td.gateway.pay.dto.admin.DecryptedCredential;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

import java.time.Duration;
import java.util.UUID;

/**
 * Real connector for <a href="https://docs.pawapay.io">PawaPay</a>'s sandbox
 * Merchant API v2 — a genuine (non-simulated) mobile money aggregator,
 * unlike the other {@link ConfigurableProvider} adapters. It does not cover
 * Chad; it's wired up for end-to-end sandbox testing against real CEMAC/XAF
 * correspondents (Cameroon, Gabon, Republic of the Congo).
 *
 * <p>PawaPay's API is asynchronous by design: {@code /v2/deposits} and
 * {@code /v2/payouts} only accept the request and return the final outcome
 * later via a webhook callback. Since this gateway's provider contract
 * expects a synchronous verdict and no public callback URL is wired
 * up for the sandbox, this adapter polls PawaPay's status endpoint for a
 * bounded time instead. The sandbox skips the customer PIN prompt entirely,
 * so test transactions normally resolve within a couple of seconds; if the
 * bound is reached with no terminal status, the transaction is left
 * {@code PENDING} rather than guessing an outcome.
 */
@Slf4j
@Component
public class PawaPayProvider extends ConfigurableProvider {

    private static final String DEFAULT_BASE_URL = "https://api.sandbox.pawapay.io";
    private static final Duration POLL_INTERVAL = Duration.ofSeconds(2);
    private static final int MAX_POLL_ATTEMPTS = 12;

    private final RestTemplate restTemplate;

    public PawaPayProvider(ProviderCredentialService credentials, RestTemplate restTemplate) {
        super(credentials);
        this.restTemplate = restTemplate;
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.PAWAPAY;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        return execute(request, PaymentType.PAYIN);
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        return execute(request, PaymentType.PAYOUT);
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "PawaPay : consultation de statut hors cycle pay/disburse non encore implémentée.");
    }

    private PaymentResponse execute(PaymentRequest request, PaymentType type) {
        DecryptedCredential creds = requireConfigured();
        String baseUrl = blankToDefault(creds.getBaseUrl());
        HttpHeaders headers = authHeaders(creds);

        PawaPayPredictProviderResponse prediction = predictProvider(baseUrl, headers, request.getAccount());
        String amount = request.getAmount().stripTrailingZeros().toPlainString();
        PawaPayMoneyParty party = new PawaPayMoneyParty(
                "MMO", new PawaPayAccountDetails(prediction.getPhoneNumber(), prediction.getProvider()));

        return type == PaymentType.PAYIN
                ? executeDeposit(request, baseUrl, headers, amount, party)
                : executePayout(request, baseUrl, headers, amount, party);
    }

    private PaymentResponse executeDeposit(PaymentRequest request, String baseUrl, HttpHeaders headers,
                                             String amount, PawaPayMoneyParty payer) {
        String depositId = UUID.randomUUID().toString();
        PawaPayDepositRequest body = new PawaPayDepositRequest();
        body.setDepositId(depositId);
        body.setAmount(amount);
        body.setCurrency(request.getCurrency());
        body.setPayer(payer);

        PawaPayDepositInitiateResponse initiate = postForEntity(
                baseUrl + "/v2/deposits", headers, body, PawaPayDepositInitiateResponse.class);
        if (!"ACCEPTED".equals(initiate.getStatus())) {
            log.warn("PawaPay deposit {} rejeté à l'initiation : {}", depositId, initiate.getFailureReason());
            return build(request, PaymentType.PAYIN, PaymentStatus.FAILED, depositId);
        }

        PawaPayDepositStatusData finalState = pollDepositStatus(baseUrl, headers, depositId);
        PaymentStatus status = toStatus(finalState == null ? null : finalState.getStatus());
        if (status == PaymentStatus.FAILED) {
            log.warn("PawaPay deposit {} échoué : {}", depositId, finalState.getFailureReason());
        }
        String providerReference = (finalState != null && finalState.getProviderTransactionId() != null)
                ? finalState.getProviderTransactionId() : depositId;
        return build(request, PaymentType.PAYIN, status, providerReference);
    }

    private PaymentResponse executePayout(PaymentRequest request, String baseUrl, HttpHeaders headers,
                                            String amount, PawaPayMoneyParty recipient) {
        String payoutId = UUID.randomUUID().toString();
        PawaPayPayoutRequest body = new PawaPayPayoutRequest();
        body.setPayoutId(payoutId);
        body.setAmount(amount);
        body.setCurrency(request.getCurrency());
        body.setRecipient(recipient);

        PawaPayPayoutInitiateResponse initiate = postForEntity(
                baseUrl + "/v2/payouts", headers, body, PawaPayPayoutInitiateResponse.class);
        if (!"ACCEPTED".equals(initiate.getStatus())) {
            log.warn("PawaPay payout {} rejeté à l'initiation : {}", payoutId, initiate.getFailureReason());
            return build(request, PaymentType.PAYOUT, PaymentStatus.FAILED, payoutId);
        }

        PawaPayPayoutStatusData finalState = pollPayoutStatus(baseUrl, headers, payoutId);
        PaymentStatus status = toStatus(finalState == null ? null : finalState.getStatus());
        if (status == PaymentStatus.FAILED) {
            log.warn("PawaPay payout {} échoué : {}", payoutId, finalState.getFailureReason());
        }
        String providerReference = (finalState != null && finalState.getProviderTransactionId() != null)
                ? finalState.getProviderTransactionId() : payoutId;
        return build(request, PaymentType.PAYOUT, status, providerReference);
    }

    private PawaPayDepositStatusData pollDepositStatus(String baseUrl, HttpHeaders headers, String depositId) {
        for (int attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt++) {
            sleep();
            PawaPayDepositStatusEnvelope envelope = getForEntity(
                    baseUrl + "/v2/deposits/" + depositId, headers, PawaPayDepositStatusEnvelope.class);
            if (envelope.getData() != null && isTerminal(envelope.getData().getStatus())) {
                return envelope.getData();
            }
        }
        log.warn("PawaPay deposit {} toujours non terminal après {} tentatives, laissé en PENDING.",
                depositId, MAX_POLL_ATTEMPTS);
        return null;
    }

    private PawaPayPayoutStatusData pollPayoutStatus(String baseUrl, HttpHeaders headers, String payoutId) {
        for (int attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt++) {
            sleep();
            PawaPayPayoutStatusEnvelope envelope = getForEntity(
                    baseUrl + "/v2/payouts/" + payoutId, headers, PawaPayPayoutStatusEnvelope.class);
            if (envelope.getData() != null && isTerminal(envelope.getData().getStatus())) {
                return envelope.getData();
            }
        }
        log.warn("PawaPay payout {} toujours non terminal après {} tentatives, laissé en PENDING.",
                payoutId, MAX_POLL_ATTEMPTS);
        return null;
    }

    private PawaPayPredictProviderResponse predictProvider(String baseUrl, HttpHeaders headers, String phoneNumber) {
        return postForEntity(baseUrl + "/v2/predict-provider", headers,
                new PawaPayPredictProviderRequest(phoneNumber), PawaPayPredictProviderResponse.class);
    }

    private <T> T postForEntity(String url, HttpHeaders headers, Object body, Class<T> type) {
        return restTemplate.postForEntity(url, new HttpEntity<>(body, headers), type).getBody();
    }

    private <T> T getForEntity(String url, HttpHeaders headers, Class<T> type) {
        return restTemplate.exchange(url, HttpMethod.GET, new HttpEntity<>(headers), type).getBody();
    }

    private HttpHeaders authHeaders(DecryptedCredential creds) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(creds.getApiKey());
        return headers;
    }

    private static boolean isTerminal(String status) {
        return "COMPLETED".equals(status) || "FAILED".equals(status);
    }

    private static PaymentStatus toStatus(String pawaPayStatus) {
        if ("COMPLETED".equals(pawaPayStatus)) {
            return PaymentStatus.SUCCESS;
        }
        if ("FAILED".equals(pawaPayStatus)) {
            return PaymentStatus.FAILED;
        }
        return PaymentStatus.PENDING;
    }

    private static String blankToDefault(String baseUrl) {
        return (baseUrl == null || baseUrl.isBlank()) ? DEFAULT_BASE_URL : baseUrl;
    }

    private PaymentResponse build(PaymentRequest request, PaymentType type, PaymentStatus status, String providerReference) {
        return PaymentResponse.builder()
                .reference(request.getReference())
                .provider(getCode())
                .type(type)
                .status(status)
                .providerReference(providerReference)
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .account(request.getAccount())
                .build();
    }

    private void sleep() {
        try {
            Thread.sleep(POLL_INTERVAL.toMillis());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new RuntimeException("Interrompu pendant l'attente du statut PawaPay", e);
        }
    }
}
