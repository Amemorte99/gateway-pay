package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayPayoutStatusData {
    private String payoutId;
    private String status;
    private String amount;
    private String currency;
    private String country;
    private PawaPayMoneyParty recipient;
    private PawaPayFailureReason failureReason;
    private String providerTransactionId;
    private String created;
}
