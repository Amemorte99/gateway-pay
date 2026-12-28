package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayPayoutInitiateResponse {
    private String payoutId;
    private String status;
    private String created;
    private PawaPayFailureReason failureReason;
}
