package td.gateway.pay.service.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.ProviderCategory;
import td.gateway.pay.dto.admin.DecryptedCredential;
import td.gateway.pay.dto.admin.ProviderCredentialSummary;
import td.gateway.pay.dto.admin.ProviderCredentialUpsertRequest;
import td.gateway.pay.dto.payment.PaymentMethodResponse;
import td.gateway.pay.entity.ProviderCredential;
import td.gateway.pay.exception.ProviderNotConfiguredException;
import td.gateway.pay.repository.ProviderCredentialRepository;
import td.gateway.pay.security.CredentialCipher;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

/**
 * Single source of truth for how each payment provider is wired: its
 * category, base URL, and encrypted credentials. Provider adapters resolve
 * their configuration here at call-time rather than hardcoding it, so
 * plugging in a new provider is an admin-UI action, not a code change.
 */
@Service
@RequiredArgsConstructor
public class ProviderCredentialService {

    private static final Map<PaymentProvider, ProviderDefaults> DEFAULTS = new EnumMap<>(PaymentProvider.class);

    static {
        DEFAULTS.put(PaymentProvider.AIRTEL_MONEY, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "Airtel Money"));
        DEFAULTS.put(PaymentProvider.MOOV_MONEY, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "Moov Money (Flooz)"));
        DEFAULTS.put(PaymentProvider.ORANGE_MONEY, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "Orange Money"));
        DEFAULTS.put(PaymentProvider.WAVE, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "Wave"));
        DEFAULTS.put(PaymentProvider.CARD, new ProviderDefaults(ProviderCategory.CARD, "Carte bancaire (Visa / Mastercard)"));
        DEFAULTS.put(PaymentProvider.PAYPAL, new ProviderDefaults(ProviderCategory.WALLET, "PayPal"));
        DEFAULTS.put(PaymentProvider.BANK_TRANSFER, new ProviderDefaults(ProviderCategory.BANK_TRANSFER, "Virement bancaire"));
        DEFAULTS.put(PaymentProvider.PAWAPAY, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "PawaPay (sandbox réel, Cameroun/Gabon/Congo)"));
        DEFAULTS.put(PaymentProvider.NITA_ACHAT_EN_LIGNE, new ProviderDefaults(ProviderCategory.MOBILE_MONEY, "NITA — Achat en ligne (sandbox réel)"));
    }

    private final ProviderCredentialRepository repository;
    private final CredentialCipher cipher;

    public List<ProviderCredentialSummary> listCatalog() {
        return java.util.Arrays.stream(PaymentProvider.values())
                .map(provider -> repository.findByProvider(provider)
                        .map(this::toSummary)
                        .orElseGet(() -> defaultSummary(provider)))
                .toList();
    }

    public ProviderCredentialSummary get(PaymentProvider provider) {
        return repository.findByProvider(provider)
                .map(this::toSummary)
                .orElseGet(() -> defaultSummary(provider));
    }

    public ProviderCredentialSummary upsert(PaymentProvider provider, ProviderCredentialUpsertRequest request) {
        ProviderCredential credential = repository.findByProvider(provider)
                .orElseGet(() -> ProviderCredential.builder().provider(provider).build());

        ProviderDefaults defaults = DEFAULTS.get(provider);
        credential.setCategory(request.getCategory() != null ? request.getCategory() : defaults.category());
        credential.setDisplayName(blankToDefault(request.getDisplayName(), defaults.displayName()));
        credential.setBaseUrl(request.getBaseUrl());
        credential.setClientId(request.getClientId());
        credential.setEnabled(request.isEnabled());
        credential.setPayinEnabled(request.isPayinEnabled());
        credential.setPayoutEnabled(request.isPayoutEnabled());

        if (request.getClientSecret() != null && !request.getClientSecret().isBlank()) {
            credential.setClientSecretCipher(cipher.encrypt(request.getClientSecret()));
        }
        if (request.getApiKey() != null && !request.getApiKey().isBlank()) {
            credential.setApiKeyCipher(cipher.encrypt(request.getApiKey()));
        }
        if (request.getWebhookSecret() != null && !request.getWebhookSecret().isBlank()) {
            credential.setWebhookSecretCipher(cipher.encrypt(request.getWebhookSecret()));
        }
        if (request.getSigningSecret() != null && !request.getSigningSecret().isBlank()) {
            credential.setSigningSecretCipher(cipher.encrypt(request.getSigningSecret()));
        }

        return toSummary(repository.save(credential));
    }

    public void delete(PaymentProvider provider) {
        repository.findByProvider(provider).ifPresent(repository::delete);
    }

    public boolean isConfigured(PaymentProvider provider) {
        return repository.findByProvider(provider)
                .map(c -> c.isEnabled() && c.getClientSecretCipher() != null)
                .orElse(false);
    }

    public DecryptedCredential getDecryptedOrThrow(PaymentProvider provider) {
        ProviderCredential credential = repository.findByProvider(provider)
                .filter(ProviderCredential::isEnabled)
                .orElseThrow(() -> new ProviderNotConfiguredException(
                        defaults(provider).displayName() + " : identifiants non configurés ou désactivés. "
                                + "Ajoutez-les dans l'espace admin (/admin/providers)."));
        return DecryptedCredential.builder()
                .baseUrl(credential.getBaseUrl())
                .clientId(credential.getClientId())
                .clientSecret(cipher.decrypt(credential.getClientSecretCipher()))
                .apiKey(cipher.decrypt(credential.getApiKeyCipher()))
                .webhookSecret(cipher.decrypt(credential.getWebhookSecretCipher()))
                .signingSecret(cipher.decrypt(credential.getSigningSecretCipher()))
                .build();
    }

    public List<PaymentMethodResponse> listEnabledMethods(boolean payin) {
        return repository.findAll().stream()
                .filter(ProviderCredential::isEnabled)
                .filter(c -> payin ? c.isPayinEnabled() : c.isPayoutEnabled())
                .map(c -> PaymentMethodResponse.builder()
                        .provider(c.getProvider())
                        .category(c.getCategory())
                        .displayName(c.getDisplayName())
                        .build())
                .toList();
    }

    private ProviderDefaults defaults(PaymentProvider provider) {
        return DEFAULTS.get(provider);
    }

    private ProviderCredentialSummary defaultSummary(PaymentProvider provider) {
        ProviderDefaults defaults = defaults(provider);
        return ProviderCredentialSummary.builder()
                .provider(provider)
                .category(defaults.category())
                .displayName(defaults.displayName())
                .enabled(false)
                .payinEnabled(false)
                .payoutEnabled(false)
                .clientSecretConfigured(false)
                .apiKeyConfigured(false)
                .webhookSecretConfigured(false)
                .signingSecretConfigured(false)
                .build();
    }

    private ProviderCredentialSummary toSummary(ProviderCredential credential) {
        return ProviderCredentialSummary.builder()
                .provider(credential.getProvider())
                .category(credential.getCategory())
                .displayName(credential.getDisplayName())
                .baseUrl(credential.getBaseUrl())
                .clientId(credential.getClientId())
                .clientSecretConfigured(credential.getClientSecretCipher() != null)
                .apiKeyConfigured(credential.getApiKeyCipher() != null)
                .webhookSecretConfigured(credential.getWebhookSecretCipher() != null)
                .signingSecretConfigured(credential.getSigningSecretCipher() != null)
                .enabled(credential.isEnabled())
                .payinEnabled(credential.isPayinEnabled())
                .payoutEnabled(credential.isPayoutEnabled())
                .updatedAt(credential.getUpdatedAt())
                .build();
    }

    private static String blankToDefault(String value, String fallback) {
        return value == null || value.isBlank() ? fallback : value;
    }

    private record ProviderDefaults(ProviderCategory category, String displayName) {
    }
}
