package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayDepositStatusData {
    private String depositId;
    private String status;
    private String amount;
    private String currency;
    private String country;
    private PawaPayMoneyParty payer;
    private PawaPayFailureReason failureReason;
    private String providerTransactionId;
    private String created;
}
