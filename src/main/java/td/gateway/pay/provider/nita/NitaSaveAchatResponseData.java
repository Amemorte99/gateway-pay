package td.gateway.pay.provider.nita;

import lombok.Data;

@Data
public class NitaSaveAchatResponseData {
    private String requestId;
    private String codeAchat;
    private String urlPaiement;
    private Double montant;
    private String statusTransaction;
}
