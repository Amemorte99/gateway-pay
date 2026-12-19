package td.gateway.pay.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.entity.PaymentTransaction;

import java.util.List;
import java.util.Optional;

public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {
    Optional<PaymentTransaction> findByReference(String reference);

    List<PaymentTransaction> findAllByProviderAndStatus(PaymentProvider provider, PaymentStatus status);

    List<PaymentTransaction> findAllByProvider(PaymentProvider provider);

    List<PaymentTransaction> findAllByStatus(PaymentStatus status);
}
