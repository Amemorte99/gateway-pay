package td.gateway.pay.gatewaypay.dto.airtel;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AirtelValidateRequest {
    private Integer amount;
    private String country;    // "CHAD"
    private String currency;   // "XAF"
    private String msisdn;     // sans indicatif pays, ex: "98123456"
}