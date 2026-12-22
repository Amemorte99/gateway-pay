package td.gateway.pay.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import td.gateway.pay.dto.airtel.AirtelValidateRequest;
import td.gateway.pay.dto.airtel.AirtelValidateResponse;
import td.gateway.pay.service.airtel.AirtelRemittanceService;

@RestController
@RequestMapping("/api/airtel")
@RequiredArgsConstructor
public class AirtelRemittanceController {

    private final AirtelRemittanceService remittanceService;

    @PostMapping("/validate")
    public ResponseEntity<AirtelValidateResponse> validate(@RequestBody AirtelValidateRequest request) {
        return ResponseEntity.ok(remittanceService.checkEligibility(request));
    }
}
