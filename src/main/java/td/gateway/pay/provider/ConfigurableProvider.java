package td.gateway.pay.provider;

import lombok.extern.slf4j.Slf4j;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.domain.PaymentType;
import td.gateway.pay.dto.admin.DecryptedCredential;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.service.admin.ProviderCredentialService;

import java.util.UUID;

/**
 * Base for provider adapters whose configuration lives in the admin
 * credential vault rather than being hardcoded. {@link #requireConfigured()}
 * throws {@code ProviderNotConfiguredException} when the admin hasn't
 * enabled this provider yet, so every adapter honestly distinguishes "not
 * configured" from "configured but not yet wired to the real API".
 *
 * <p>None of these adapters call a real provider API yet. {@link #simulate}
 * stands in for that call so the end-to-end payment flow (including
 * cross-operator transfers) can be exercised and demonstrated before any
 * real connector is built. Every simulated reference is prefixed
 * {@code SIM-} so it is never mistaken for a real provider transaction id.
 */
@Slf4j
public abstract class ConfigurableProvider implements PaymentGatewayProvider {

    protected final ProviderCredentialService credentials;

    protected ConfigurableProvider(ProviderCredentialService credentials) {
        this.credentials = credentials;
    }

    protected final DecryptedCredential requireConfigured() {
        return credentials.getDecryptedOrThrow(getCode());
    }

    protected final PaymentResponse simulate(PaymentRequest request, PaymentType type) {
        requireConfigured();
        log.warn(
                "SIMULATION {} {} : aucun appel réel n'est fait à l'API de {} (connecteur non câblé), réponse synthétique renvoyée.",
                type, request.getReference(), getCode());
        return PaymentResponse.builder()
                .reference(request.getReference())
                .provider(getCode())
                .type(type)
                .status(PaymentStatus.SUCCESS)
                .providerReference("SIM-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .account(request.getAccount())
                .build();
    }
}
