package td.gateway.pay.provider;

import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;

public interface PaymentGatewayProvider {

    PaymentProvider getCode();

    PaymentResponse pay(PaymentRequest request);

    PaymentResponse disburse(PaymentRequest request);

    PaymentResponse checkStatus(String providerTransactionId);
}
