package td.gateway.pay.provider.moov;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

@Component
public class MoovMoneyProvider extends ConfigurableProvider {

    public MoovMoneyProvider(ProviderCredentialService credentials) {
        super(credentials);
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.MOOV_MONEY;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Moov Money : identifiants enregistrés, mais le connecteur d'encaissement n'est pas encore câblé sur l'API réelle du fournisseur.");
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Moov Money : identifiants enregistrés, mais le connecteur de décaissement n'est pas encore câblé sur l'API réelle du fournisseur.");
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException("Moov Money : consultation de statut non encore implémentée.");
    }
}
