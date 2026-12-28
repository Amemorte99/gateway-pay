package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayPayoutStatusEnvelope {
    private String status;
    private PawaPayPayoutStatusData data;
}
