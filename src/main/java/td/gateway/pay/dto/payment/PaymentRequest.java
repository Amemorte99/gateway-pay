package td.gateway.pay.dto.payment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentProvider;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentRequest {
    private PaymentProvider provider;
    private String reference;
    private String account;
    private BigDecimal amount;
    private String currency;
}
