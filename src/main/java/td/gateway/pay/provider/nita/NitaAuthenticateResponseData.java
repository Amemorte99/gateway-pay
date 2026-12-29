package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaAuthenticateResponseData {
    private String token;
    private String refreshToken;
}
