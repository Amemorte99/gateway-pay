package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaPaiementAchatRequest {
    private String codeAchat;
    private String requestId;
    private String adresseIp;
}
