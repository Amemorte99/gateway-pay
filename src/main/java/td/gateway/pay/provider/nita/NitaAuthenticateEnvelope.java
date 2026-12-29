package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaAuthenticateEnvelope {
    private String status;
    private Integer code;
    private String message;
    private NitaAuthenticateResponseData data;
}
