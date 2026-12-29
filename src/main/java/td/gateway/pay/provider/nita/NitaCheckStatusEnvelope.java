package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaCheckStatusEnvelope {
    private String status;
    private Integer code;
    private String message;
    private NitaCheckStatusResponseData data;
}
