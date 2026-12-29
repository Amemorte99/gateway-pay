package td.gateway.pay.provider.nita;

import lombok.Data;

import java.util.List;

@Data
public class NitaSaveAchatRequest {
    private List<String> descriptionAchat;
    private Double montantTransaction;
    private String motifTransaction;
    private String requestId;
    private String phoneClient;
    private String adresseIp;
    private String urlCallback;
    private String urlRetour;
    private Boolean numeroModifiable;
}
