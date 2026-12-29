package td.gateway.pay.dto.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Plaintext credential, resolved at call-time for a provider adapter. Never
 * serialized over REST — internal service-to-service use only.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DecryptedCredential {
    private String baseUrl;
    private String clientId;
    private String clientSecret;
    private String apiKey;
    private String webhookSecret;
    private String signingSecret;
}
