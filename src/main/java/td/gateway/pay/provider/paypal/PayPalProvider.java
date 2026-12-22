package td.gateway.pay.provider.paypal;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentType;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.provider.ConfigurableProvider;
import td.gateway.pay.service.admin.ProviderCredentialService;

@Component
public class PayPalProvider extends ConfigurableProvider {

    public PayPalProvider(ProviderCredentialService credentials) {
        super(credentials);
    }

    @Override
    public PaymentProvider getCode() {
        return PaymentProvider.PAYPAL;
    }

    @Override
    public PaymentResponse pay(PaymentRequest request) {
        return simulate(request, PaymentType.PAYIN);
    }

    @Override
    public PaymentResponse disburse(PaymentRequest request) {
        return simulate(request, PaymentType.PAYOUT);
    }

    @Override
    public PaymentResponse checkStatus(String providerTransactionId) {
        requireConfigured();
        throw new UnsupportedOperationException("PayPal : consultation de statut non encore implémentée.");
    }
}
