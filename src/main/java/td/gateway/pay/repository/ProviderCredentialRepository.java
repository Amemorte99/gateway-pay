package td.gateway.pay.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.entity.ProviderCredential;

import java.util.Optional;

public interface ProviderCredentialRepository extends JpaRepository<ProviderCredential, Long> {
    Optional<ProviderCredential> findByProvider(PaymentProvider provider);
}
