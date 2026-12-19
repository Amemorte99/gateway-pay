package td.gateway.pay.provider;

import org.springframework.stereotype.Component;
import td.gateway.pay.domain.PaymentProvider;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class PaymentGatewayRegistry {

    private final Map<PaymentProvider, PaymentGatewayProvider> providers;

    public PaymentGatewayRegistry(List<PaymentGatewayProvider> providers) {
        this.providers = providers.stream()
                .collect(Collectors.toMap(PaymentGatewayProvider::getCode, Function.identity()));
    }

    public PaymentGatewayProvider resolve(PaymentProvider code) {
        PaymentGatewayProvider provider = providers.get(code);
        if (provider == null) {
            throw new IllegalArgumentException("Aucun moyen de paiement enregistré pour: " + code);
        }
        return provider;
    }
}
