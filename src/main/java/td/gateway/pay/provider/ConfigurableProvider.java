package td.gateway.pay.provider;

import td.gateway.pay.dto.admin.DecryptedCredential;
import td.gateway.pay.service.admin.ProviderCredentialService;

/**
 * Base for provider adapters whose configuration lives in the admin
 * credential vault rather than being hardcoded. {@link #requireConfigured()}
 * throws {@code ProviderNotConfiguredException} when the admin hasn't
 * enabled this provider yet, so every adapter honestly distinguishes "not
 * configured" from "configured but not yet wired to the real API".
 */
public abstract class ConfigurableProvider implements PaymentGatewayProvider {

    protected final ProviderCredentialService credentials;

    protected ConfigurableProvider(ProviderCredentialService credentials) {
        this.credentials = credentials;
    }

    protected final DecryptedCredential requireConfigured() {
        return credentials.getDecryptedOrThrow(getCode());
    }
}
