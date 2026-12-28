package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayFailureReason {
    private String failureCode;
    private String failureMessage;
}
