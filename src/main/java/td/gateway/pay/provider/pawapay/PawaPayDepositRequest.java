package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayDepositRequest {
    private String depositId;
    private String amount;
    private String currency;
    private PawaPayMoneyParty payer;
}
