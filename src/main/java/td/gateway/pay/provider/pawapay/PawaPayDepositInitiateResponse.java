package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayDepositInitiateResponse {
    private String depositId;
    private String status;
    private String created;
    private PawaPayFailureReason failureReason;
}
