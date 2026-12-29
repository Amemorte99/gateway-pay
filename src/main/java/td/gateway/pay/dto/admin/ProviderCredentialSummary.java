package td.gateway.pay.dto.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.ProviderCategory;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProviderCredentialSummary {
    private PaymentProvider provider;
    private ProviderCategory category;
    private String displayName;
    private String baseUrl;
    private String clientId;
    private boolean clientSecretConfigured;
    private boolean apiKeyConfigured;
    private boolean webhookSecretConfigured;
    private boolean signingSecretConfigured;
    private boolean enabled;
    private boolean payinEnabled;
    private boolean payoutEnabled;
    private Instant updatedAt;
}
