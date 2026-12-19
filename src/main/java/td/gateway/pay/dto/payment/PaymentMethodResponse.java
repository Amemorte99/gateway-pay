package td.gateway.pay.dto.payment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.ProviderCategory;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentMethodResponse {
    private PaymentProvider provider;
    private ProviderCategory category;
    private String displayName;
}
