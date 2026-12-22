package td.gateway.pay.dto.payment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentProvider;

import java.math.BigDecimal;

/**
 * Collects funds from {@code sourceProvider} and, once that leg succeeds,
 * pays them out through {@code destinationProvider} — e.g. a customer pays
 * with Airtel Money and the recipient receives it on Moov Money (Flooz).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransferRequest {
    private String reference;
    private PaymentProvider sourceProvider;
    private String sourceAccount;
    private PaymentProvider destinationProvider;
    private String destinationAccount;
    private BigDecimal amount;
    private String currency;
}
