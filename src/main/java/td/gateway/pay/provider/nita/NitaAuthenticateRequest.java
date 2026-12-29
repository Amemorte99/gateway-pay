package td.gateway.pay.provider.nita;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NitaAuthenticateRequest {
    private String username;
    private String password;
}
