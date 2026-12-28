package td.gateway.pay.provider.pawapay;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PawaPayAccountDetails {
    private String phoneNumber;
    private String provider;
}
