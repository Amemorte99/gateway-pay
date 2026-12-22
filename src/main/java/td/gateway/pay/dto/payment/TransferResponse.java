package td.gateway.pay.dto.payment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentStatus;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransferResponse {
    private String reference;
    private PaymentStatus status;
    private PaymentResponse collection;
    private PaymentResponse payout;
}
