package td.gateway.pay.gatewaypay.dto.airtel;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AirtelTokenRequest {
    @JsonProperty("client_id")     private String clientId;
    @JsonProperty("client_secret") private String clientSecret;
    @JsonProperty("grant_type")    private String grantType = "client_credentials";
}