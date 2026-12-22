package td.gateway.pay.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.PaymentStatus;
import td.gateway.pay.dto.payment.PaymentRequest;
import td.gateway.pay.dto.payment.PaymentResponse;
import td.gateway.pay.dto.payment.TransferRequest;
import td.gateway.pay.dto.payment.TransferResponse;
import td.gateway.pay.service.payment.PaymentService;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping
    public ResponseEntity<List<PaymentResponse>> list(
            @RequestParam(required = false) PaymentProvider provider,
            @RequestParam(required = false) PaymentStatus status) {
        return ResponseEntity.ok(paymentService.listTransactions(provider, status));
    }

    @PostMapping
    public ResponseEntity<PaymentResponse> pay(@RequestBody PaymentRequest request) {
        return ResponseEntity.ok(paymentService.pay(request));
    }

    @PostMapping("/disbursements")
    public ResponseEntity<PaymentResponse> disburse(@RequestBody PaymentRequest request) {
        return ResponseEntity.ok(paymentService.disburse(request));
    }

    @PostMapping("/transfers")
    public ResponseEntity<TransferResponse> transfer(@RequestBody TransferRequest request) {
        return ResponseEntity.ok(paymentService.transfer(request));
    }

    @GetMapping("/{reference}/status")
    public ResponseEntity<PaymentResponse> status(@PathVariable String reference) {
        return ResponseEntity.ok(paymentService.checkStatus(reference));
    }
}
