package td.gateway.pay.dto.payment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.domain.PaymentType;

import java.math.BigDecimal;
import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {
    private String reference;
    private PaymentProvider provider;
    private PaymentType type;
    private PaymentStatus status;
    private String providerReference;
    private BigDecimal amount;
    private String currency;
    private String account;
    private Instant createdAt;
    private Instant updatedAt;
}
