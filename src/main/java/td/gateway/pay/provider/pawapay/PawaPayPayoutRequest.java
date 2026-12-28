package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayPayoutRequest {
    private String payoutId;
    private String amount;
    private String currency;
    private PawaPayMoneyParty recipient;
}
