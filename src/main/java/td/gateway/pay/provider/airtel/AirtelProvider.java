package td.gateway.pay.provider.airtel;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

@Component
public class AirtelProvider extends ConfigurableProvider {

    public AirtelProvider(ProviderCredentialService credentials) {
        super(credentials);
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.AIRTEL_MONEY;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Airtel Money : le payin n'est pas encore implémenté, seul le contrôle d'éligibilité (/api/airtel/validate) existe actuellement.");
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        requireConfigured();
        throw new UnsupportedOperationException(
                "Airtel Money : l'exécution de la remise n'est pas encore implémentée, seul le contrôle d'éligibilité (/api/airtel/validate) existe actuellement.");
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException("Airtel Money : consultation de statut non encore implémentée.");
    }
}
