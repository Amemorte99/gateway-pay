package td.gateway.pay.dto.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.ProviderCategory;

/**
 * Secret fields (clientSecret/apiKey/webhookSecret) left blank keep whatever
 * is already stored — the admin UI never re-displays decrypted secrets, so
 * leaving a field empty means "no change", not "clear it".
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProviderCredentialUpsertRequest {
    private ProviderCategory category;
    private String displayName;
    private String baseUrl;
    private String clientId;
    private String clientSecret;
    private String apiKey;
    private String webhookSecret;
    private String signingSecret;
    private boolean enabled;
    private boolean payinEnabled;
    private boolean payoutEnabled;
}
