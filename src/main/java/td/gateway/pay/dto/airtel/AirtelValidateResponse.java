package td.gateway.pay.gatewaypay.dto.airtel;

import lombok.Data;

@Data
public class AirtelValidateResponse {
    private String accountStatus;   // Y / N
    private Boolean userBarred;
    private String barType;
    private String firstName;
    private String lastName;
    private String message;
    private String msisdn;
    private Boolean pinSet;
    private String status;          // "200" = OK
}