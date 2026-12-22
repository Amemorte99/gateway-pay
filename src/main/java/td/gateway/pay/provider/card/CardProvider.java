package td.gateway.pay.provider.card;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

/**
 * Generic card-acquiring rail (Visa / Mastercard go through the same
 * acquirer integration, not separate providers).
 */
@Component
public class CardProvider extends ConfigurableProvider {

    public CardProvider(ProviderCredentialService credentials) {
        super(credentials);
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.CARD;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Carte bancaire : identifiants d'acquisition enregistrés, mais le connecteur d'encaissement par carte n'est pas encore câblé sur l'API réelle de l'acquéreur.");
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Carte bancaire : le décaissement vers une carte n'est pas encore câblé sur l'API réelle de l'acquéreur.");
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException("Carte bancaire : consultation de statut non encore implémentée.");
    }
}
