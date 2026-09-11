package td.gateway.pay.gatewaypay.service.airtel;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import td.gateway.pay.dto.airtel.AirtelValidateResponse;
import td.gateway.pay.gatewaypay.config.AirtelConfig;
import td.gateway.pay.gatewaypay.dto.airtel.AirtelValidateRequest;
import td.gateway.pay.gatewaypay.exception.AirtelApiException;

@Slf4j
@Service
@RequiredArgsConstructor
public class AirtelRemittanceService {

    private final RestTemplate restTemplate;
    private final AirtelConfig config;
    private final AirtelAuthService authService;

    public AirtelValidateResponse checkEligibility(AirtelValidateRequest request) {
        String url = config.getBaseUrl() + "/openapi/moneytransfer/v2/validate";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(java.util.List.of(MediaType.ALL));
        headers.setBearerAuth(authService.getAccessToken());

        try {
            ResponseEntity<AirtelValidateResponse> resp = restTemplate.postForEntity(
                    url,
                    new HttpEntity<>(request, headers),
                    AirtelValidateResponse.class
            );

            AirtelValidateResponse body = resp.getBody();
            log.info("Validate Airtel → status={}, accountStatus={}",
                    body != null ? body.getStatus() : null,
                    body != null ? body.getAccountStatus() : null);
            return body;

        } catch (Exception e) {
            log.error("❌ Erreur validate Airtel pour msisdn={}", request.getMsisdn(), e);
            throw new AirtelApiException("Erreur validate Airtel: " + e.getMessage(), e);
        }
    }
}