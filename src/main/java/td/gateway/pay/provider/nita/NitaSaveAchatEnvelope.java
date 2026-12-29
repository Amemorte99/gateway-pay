package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaSaveAchatEnvelope {
    private String status;
    private Integer code;
    private String message;
    private NitaSaveAchatResponseData data;
}
