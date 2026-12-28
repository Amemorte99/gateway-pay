package td.gateway.pay.provider.pawapay;

import lombok.Data;

@Data
public class PawaPayPredictProviderResponse {
    private String country;
    private String provider;
    private String phoneNumber;
}
