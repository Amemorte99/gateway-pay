package td.gateway.pay.gatewaypay.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AirtelApiException.class)
    public ResponseEntity<ErrorResponse> handleAirtel(AirtelApiException ex) {
        log.error("Erreur Airtel: {}", ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                .body(new ErrorResponse("AIRTEL_ERROR", ex.getMessage()));
    }
}