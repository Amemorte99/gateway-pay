package td.gateway.pay.config;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.admin.ProviderCredentialUpsertRequest;
import td.gateway.pay.repository.ProviderCredentialRepository;
import td.gateway.pay.service.admin.ProviderCredentialService;

/**
 * Seeds Airtel Money as already configured in dev so the existing payin
 * flow keeps working without a manual admin step. In any other profile,
 * every provider starts unconfigured until an admin sets it up for real.
 */
@Profile("dev")
@Component
@RequiredArgsConstructor
public class DevDataSeeder implements CommandLineRunner {

    private final ProviderCredentialRepository repository;
    private final ProviderCredentialService providerCredentialService;

    @Override
    public void run(String... args) {
        if (repository.findByProvider(PaymentProvider.AIRTEL_MONEY).isPresent()) {
            return;
        }
        providerCredentialService.upsert(PaymentProvider.AIRTEL_MONEY, ProviderCredentialUpsertRequest.builder()
                .displayName("Airtel Money")
                .baseUrl("https://openapi.airtel.africa")
                .clientId("dev-client-id")
                .clientSecret("dev-client-secret")
                .enabled(true)
                .payinEnabled(true)
                .payoutEnabled(true)
                .build());
    }
}
