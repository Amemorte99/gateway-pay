package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaPaiementAchatResponseData {
    private String code;
    private String codeAchat;
    private String requestId;
}
