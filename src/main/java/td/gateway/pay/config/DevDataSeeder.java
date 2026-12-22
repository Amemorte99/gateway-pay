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
 * Seeds Airtel Money and Moov Money (Flooz) as already configured in dev so
 * the payin/payout flow — including a cross-operator transfer between the
 * two — keeps working without a manual admin step. In any other profile,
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
        if (repository.findByProvider(PaymentProvider.AIRTEL_MONEY).isEmpty()) {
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

        if (repository.findByProvider(PaymentProvider.MOOV_MONEY).isEmpty()) {
            providerCredentialService.upsert(PaymentProvider.MOOV_MONEY, ProviderCredentialUpsertRequest.builder()
                    .displayName("Moov Money (Flooz)")
                    .baseUrl("https://api.moov-africa.td")
                    .clientId("dev-client-id")
                    .clientSecret("dev-client-secret")
                    .enabled(true)
                    .payinEnabled(true)
                    .payoutEnabled(true)
                    .build());
        }
    }
}
