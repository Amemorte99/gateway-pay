package td.gateway.pay.provider.pawapay;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PawaPayMoneyParty {
    private String type;
    private PawaPayAccountDetails accountDetails;
}
