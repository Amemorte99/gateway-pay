package td.gateway.pay.provider.nita;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.domain.PaymentType;
import td.gateway.pay.dto.admin.DecryptedCredential;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

import java.util.List;

/**
 * Real connector for NITA Transfert's "Achat en ligne" product (hosted
 * online-purchase checkout) — payin only, a genuine (non-simulated) call
 * against their sandbox v2 API, covering Chad (unlike {@link
 * td.gateway.pay.provider.pawapay.PawaPayProvider}).
 *
 * <p>In production, the customer settles the purchase on NITA's hosted
 * payment page (reached via {@code urlPaiement}), which this backend can't
 * drive from a server-to-server call. In Test mode NITA exposes a
 * sandbox-only shortcut ({@code paiementAchat}) that marks the purchase as
 * paid without a live customer, which this connector uses so {@link #pay}
 * can still return a synchronous verdict as the rest of this gateway's
 * {@link td.gateway.pay.provider.PaymentGatewayProvider} adapters do. This
 * makes {@code pay()} sandbox-only by construction: pointed at Production,
 * the {@code paiementAchat} call would simply fail.
 */
@Slf4j
@Component
public class NitaAchatEnLigneProvider extends ConfigurableProvider {

    private static final String PATH_SAVE = "/api/v2/nitaServices/achatEnLigne/saveAchatEnLigne";
    private static final String PATH_CHECK_STATUS = "/api/v2/nitaServices/achatEnLigne/checkAchatStatus";
    private static final String PATH_PAIEMENT = "/api/v2/nitaServices/achatEnLigne/paiementAchat";

    private final NitaClient client;

    public NitaAchatEnLigneProvider(ProviderCredentialService credentials, NitaClient client) {
        super(credentials);
        this.client = client;
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.NITA_ACHAT_EN_LIGNE;
    }

    // NITA always settles in XOF regardless of request.getCurrency() — its API
    // takes no currency parameter at all. PaymentService persists the
    // currency recorded at request time, not what a provider returns here,
    // so this is a known display caveat rather than something fixable locally.
    @Override
    public PaymentResponse pay(PaymentRequest request) {
        DecryptedCredential creds = requireConfigured();
        String token = client.authenticate(creds);

        NitaSaveAchatRequest saveRequest = new NitaSaveAchatRequest();
        saveRequest.setDescriptionAchat(List.of("Paiement " + request.getReference()));
        saveRequest.setMontantTransaction(request.getAmount().doubleValue());
        saveRequest.setMotifTransaction("Paiement gateway-pay " + request.getReference());
        saveRequest.setRequestId(request.getReference());
        saveRequest.setPhoneClient(request.getAccount());
        saveRequest.setAdresseIp("127.0.0.1");

        NitaSaveAchatEnvelope saveEnvelope = client.post(creds, token, PATH_SAVE, saveRequest, NitaSaveAchatEnvelope.class);
        if (saveEnvelope == null || !"SUCCESS".equals(saveEnvelope.getStatus()) || saveEnvelope.getData() == null) {
            log.warn("NITA saveAchatEnLigne échoué pour {} : {}", request.getReference(),
                    saveEnvelope == null ? null : saveEnvelope.getMessage());
            return build(request, PaymentStatus.FAILED, null);
        }
        String codeAchat = saveEnvelope.getData().getCodeAchat();

        NitaPaiementAchatRequest paiementRequest = new NitaPaiementAchatRequest();
        paiementRequest.setCodeAchat(codeAchat);
        paiementRequest.setRequestId(request.getReference());
        client.put(creds, token, PATH_PAIEMENT, paiementRequest, NitaPaiementAchatEnvelope.class);

        NitaCheckStatusRequest statusRequest = new NitaCheckStatusRequest();
        statusRequest.setRequestId(request.getReference());
        NitaCheckStatusEnvelope statusEnvelope = client.post(creds, token, PATH_CHECK_STATUS, statusRequest, NitaCheckStatusEnvelope.class);

        PaymentStatus status = toStatus(statusEnvelope);
        if (status == PaymentStatus.FAILED) {
            log.warn("NITA achat {} non payé : {}", codeAchat,
                    statusEnvelope == null ? null : statusEnvelope.getData());
        }
        return build(request, status, codeAchat);
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "NITA Achat en ligne : produit de paiement entrant uniquement, pas de décaissement.");
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "NITA Achat en ligne : consultation de statut hors cycle pay() non encore implémentée.");
    }

    private static PaymentStatus toStatus(NitaCheckStatusEnvelope envelope) {
        if (envelope == null || envelope.getData() == null || envelope.getData().getCode() == null) {
            return PaymentStatus.PENDING;
        }
        return switch (envelope.getData().getCode()) {
            case "1" -> PaymentStatus.SUCCESS;
            case "0" -> PaymentStatus.PENDING;
            case "2" -> PaymentStatus.CANCELLED;
            default -> PaymentStatus.FAILED;
        };
    }

    private PaymentResponse build(PaymentRequest request, PaymentStatus status, String providerReference) {
        return PaymentResponse.builder()
                .reference(request.getReference())
                .provider(getCode())
                .type(PaymentType.PAYIN)
                .status(status)
                .providerReference(providerReference)
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .account(request.getAccount())
                .build();
    }
}
