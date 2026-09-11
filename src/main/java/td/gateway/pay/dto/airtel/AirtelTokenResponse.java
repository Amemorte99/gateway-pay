package td.gateway.pay.gatewaypay.dto.airtel;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class AirtelTokenResponse {
    @JsonProperty("access_token") private String accessToken;
    @JsonProperty("expires_in")   private String expiresIn;
    @JsonProperty("token_type")   private String tokenType;
}