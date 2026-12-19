package td.gateway.pay.provider.airtel;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.PaymentGatewayProvider;

@Component
public class AirtelProvider implements PaymentGatewayProvider {

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.AIRTEL_MONEY;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        throw new UnsupportedOperationException(
                "Airtel Money : le payin n'est pas encore implémenté, seul le contrôle d'éligibilité (/api/airtel/validate) existe actuellement.");
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        throw new UnsupportedOperationException(
                "Airtel Money : l'exécution de la remise n'est pas encore implémentée, seul le contrôle d'éligibilité (/api/airtel/validate) existe actuellement.");
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        throw new UnsupportedOperationException("Airtel Money : consultation de statut non encore implémentée.");
    }
}
