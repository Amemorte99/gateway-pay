package td.gateway.pay.service.payment;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.domain.PaymentType;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.entity.PaymentTransaction;
import td.gateway.pay.provider.PaymentGatewayProvider;
import td.gateway.pay.provider.PaymentGatewayRegistry;
import td.gateway.pay.repository.PaymentTransactionRepository;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentGatewayRegistry registry;
    private final PaymentTransactionRepository repository;

    public PaymentResponse pay(PaymentRequest request) {
        return execute(request, PaymentType.PAYIN);
    }

    public PaymentResponse disburse(PaymentRequest request) {
        return execute(request, PaymentType.PAYOUT);
    }

    public PaymentResponse checkStatus(String reference) {
        PaymentTransaction transaction = repository.findByReference(reference)
                .orElseThrow(() -> new IllegalArgumentException("Transaction inconnue: " + reference));
        return toResponse(transaction);
    }

    public List<PaymentResponse> listTransactions(PaymentProvider provider, PaymentStatus status) {
        List<PaymentTransaction> transactions;
        if (provider != null && status != null) {
            transactions = repository.findAllByProviderAndStatus(provider, status);
        } else if (provider != null) {
            transactions = repository.findAllByProvider(provider);
        } else if (status != null) {
            transactions = repository.findAllByStatus(status);
        } else {
            transactions = repository.findAll();
        }
        return transactions.stream().map(this::toResponse).toList();
    }

    private PaymentResponse execute(PaymentRequest request, PaymentType type) {
        var existing = repository.findByReference(request.getReference());
        if (existing.isPresent()) {
            log.info("Référence déjà traitée, réponse renvoyée sans rappeler le provider: {}", request.getReference());
            return toResponse(existing.get());
        }

        PaymentTransaction transaction = recordPending(request, type);
        PaymentGatewayProvider provider = registry.resolve(request.getProvider());

        try {
            PaymentResponse response = type == PaymentType.PAYIN
                    ? provider.pay(request)
                    : provider.disburse(request);
            return toResponse(recordOutcome(transaction.getId(), response.getStatus(), response.getProviderReference()));
        } catch (RuntimeException ex) {
            recordOutcome(transaction.getId(), PaymentStatus.FAILED, null);
            throw ex;
        }
    }

    /**
     * Committed in its own transaction so the PENDING row (and the idempotency
     * guarantee it provides) survives even if the provider call that follows fails.
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    protected PaymentTransaction recordPending(PaymentRequest request, PaymentType type) {
        return repository.save(PaymentTransaction.builder()
                .provider(request.getProvider())
                .type(type)
                .reference(request.getReference())
                .account(request.getAccount())
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .status(PaymentStatus.PENDING)
                .build());
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    protected PaymentTransaction recordOutcome(Long transactionId, PaymentStatus status, String providerReference) {
        PaymentTransaction transaction = repository.findById(transactionId).orElseThrow();
        transaction.setStatus(status);
        transaction.setProviderReference(providerReference);
        return repository.save(transaction);
    }

    private PaymentResponse toResponse(PaymentTransaction transaction) {
        return PaymentResponse.builder()
                .reference(transaction.getReference())
                .provider(transaction.getProvider())
                .type(transaction.getType())
                .status(transaction.getStatus())
                .providerReference(transaction.getProviderReference())
                .amount(transaction.getAmount())
                .currency(transaction.getCurrency())
                .account(transaction.getAccount())
                .createdAt(transaction.getCreatedAt())
                .updatedAt(transaction.getUpdatedAt())
                .build();
    }
}
