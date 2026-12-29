package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaCheckStatusRequest {
    private String requestId;
    private String adresseIp;
}
