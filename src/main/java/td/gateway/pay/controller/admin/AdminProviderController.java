package td.gateway.pay.controller.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.dto.admin.ProviderCredentialSummary;
import td.gateway.pay.dto.admin.ProviderCredentialUpsertRequest;
import td.gateway.pay.service.admin.ProviderCredentialService;

import java.util.List;

@RestController
@RequestMapping("/api/admin/providers")
@RequiredArgsConstructor
public class AdminProviderController {

    private final ProviderCredentialService providerCredentialService;

    @GetMapping
    public ResponseEntity<List<ProviderCredentialSummary>> list() {
        return ResponseEntity.ok(providerCredentialService.listCatalog());
    }

    @GetMapping("/{provider}")
    public ResponseEntity<ProviderCredentialSummary> get(@PathVariable PaymentProvider provider) {
        return ResponseEntity.ok(providerCredentialService.get(provider));
    }

    @PutMapping("/{provider}")
    public ResponseEntity<ProviderCredentialSummary> upsert(
            @PathVariable PaymentProvider provider, @RequestBody ProviderCredentialUpsertRequest request) {
        return ResponseEntity.ok(providerCredentialService.upsert(provider, request));
    }

    @DeleteMapping("/{provider}")
    public ResponseEntity<Void> delete(@PathVariable PaymentProvider provider) {
        providerCredentialService.delete(provider);
        return ResponseEntity.noContent().build();
    }
}
