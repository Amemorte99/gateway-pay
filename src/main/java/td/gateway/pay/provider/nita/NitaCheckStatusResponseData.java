package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaCheckStatusResponseData {
    private String code;
    private String description;
    private String codeAchat;
    private String requestId;
    private String phonePayeur;
}
