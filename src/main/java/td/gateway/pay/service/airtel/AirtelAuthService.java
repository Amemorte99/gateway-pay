package td.gateway.pay.gatewaypay.service.airtel;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import td.gateway.pay.gatewaypay.config.AirtelConfig;
import td.gateway.pay.gatewaypay.dto.airtel.AirtelTokenRequest;
import td.gateway.pay.gatewaypay.dto.airtel.AirtelTokenResponse;
import td.gateway.pay.gatewaypay.exception.AirtelApiException;


@Slf4j
@Service
@RequiredArgsConstructor
public class AirtelAuthService {

    private final RestTemplate restTemplate;
    private final AirtelConfig config;

    private String cachedToken;
    private long expiresAt = 0;

    public synchronized String getAccessToken() {
        // Marge de sécurité de 30s
        if (cachedToken != null && System.currentTimeMillis() < expiresAt - 30_000) {
            return cachedToken;
        }

        String url = config.getBaseUrl() + "/auth/oauth2/token";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(java.util.List.of(MediaType.APPLICATION_JSON));

        AirtelTokenRequest body = new AirtelTokenRequest(
                config.getClientId(),
                config.getClientSecret(),
                "client_credentials"
        );

        try {
            ResponseEntity<AirtelTokenResponse> resp = restTemplate.postForEntity(
                    url, new HttpEntity<>(body, headers), AirtelTokenResponse.class);

            AirtelTokenResponse token = resp.getBody();
            if (token == null || token.getAccessToken() == null) {
                throw new AirtelApiException("Réponse token vide");
            }

            cachedToken = token.getAccessToken();
            expiresAt = System.currentTimeMillis()
                    + Long.parseLong(token.getExpiresIn()) * 1000L;

            log.info("✅ Token Airtel obtenu, expire dans {}s", token.getExpiresIn());
            return cachedToken;

        } catch (Exception e) {
            log.error("❌ Échec obtention token Airtel", e);
            throw new AirtelApiException("Impossible d'obtenir le token Airtel: " + e.getMessage(), e);
        }
    }
}