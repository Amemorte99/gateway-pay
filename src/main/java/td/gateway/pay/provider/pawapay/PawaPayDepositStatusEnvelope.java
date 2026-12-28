package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayDepositStatusEnvelope {
    private String status;
    private PawaPayDepositStatusData data;
}
