package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaPaiementAchatEnvelope {
    private String status;
    private Integer code;
    private String message;
    private NitaPaiementAchatResponseData data;
}
