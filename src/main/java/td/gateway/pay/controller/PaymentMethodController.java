package td.gateway.pay.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import td.gateway.pay.dto.payment.PaymentMethodResponse;
import td.gateway.pay.service.admin.ProviderCredentialService;

import java.util.List;

/**
 * Public, read-only view of which payment methods ANTAVY has turned on —
 * drives the method-selector grid on the checkout page. A provider only
 * appears here once an admin has configured and enabled it.
 */
@RestController
@RequestMapping("/api/payments/methods")
@RequiredArgsConstructor
public class PaymentMethodController {

    private final ProviderCredentialService providerCredentialService;

    @GetMapping
    public ResponseEntity<List<PaymentMethodResponse>> list(
            @RequestParam(defaultValue = "PAYIN") String type) {
        boolean payin = !"PAYOUT".equalsIgnoreCase(type);
        return ResponseEntity.ok(providerCredentialService.listEnabledMethods(payin));
    }
}
