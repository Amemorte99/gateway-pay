package td.gateway.pay.provider.nita;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import td.gateway.pay.dto.admin.DecryptedCredential;
import tools.jackson.databind.ObjectMapper;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.UUID;

/**
 * Low-level HTTP client for NITA Transfert's v2 API: every call (including
 * {@code /api/authenticate} in Test mode) is signed with
 * {@code X-NT-TIMESTAMP}/{@code X-NT-NONCE}/{@code X-NT-SIGNATURE}
 * (HMAC-SHA256 over {@code timestamp + "\n" + nonce + "\n" + rawBody}), on
 * top of the static {@code X-NT-API-KEY} header and, once authenticated, a
 * JWT bearer token. No token caching: a fresh JWT is requested per call,
 * which is simple and correct for this sandbox-only connector's volumes.
 */
@Slf4j
@Component
public class NitaClient {

    private static final String DEFAULT_BASE_URL = "https://developers.nitatransfert.com";

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public NitaClient(RestTemplate restTemplate, ObjectMapper objectMapper) {
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }

    public String authenticate(DecryptedCredential creds) {
        NitaAuthenticateRequest body = new NitaAuthenticateRequest(creds.getClientId(), creds.getClientSecret());
        NitaAuthenticateEnvelope envelope = exchange(creds, null, HttpMethod.POST, "/api/authenticate", body, NitaAuthenticateEnvelope.class);
        if (envelope == null || envelope.getData() == null || envelope.getData().getToken() == null) {
            throw new IllegalStateException("Authentification NITA : réponse vide ou sans jeton.");
        }
        return envelope.getData().getToken();
    }

    public <T> T post(DecryptedCredential creds, String token, String path, Object body, Class<T> responseType) {
        return exchange(creds, token, HttpMethod.POST, path, body, responseType);
    }

    public <T> T put(DecryptedCredential creds, String token, String path, Object body, Class<T> responseType) {
        return exchange(creds, token, HttpMethod.PUT, path, body, responseType);
    }

    private <T> T exchange(DecryptedCredential creds, String token, HttpMethod method, String path, Object body, Class<T> responseType) {
        String baseUrl = blankToDefault(creds.getBaseUrl());
        String rawBody = toJson(body);
        HttpHeaders headers = signedHeaders(creds, token, rawBody);
        return restTemplate.exchange(baseUrl + path, method, new HttpEntity<>(rawBody, headers), responseType).getBody();
    }

    private HttpHeaders signedHeaders(DecryptedCredential creds, String token, String rawBody) {
        String timestamp = String.valueOf(Instant.now().getEpochSecond());
        String nonce = UUID.randomUUID().toString();
        String signature = hmacSha256Hex(creds.getSigningSecret(), timestamp + "\n" + nonce + "\n" + rawBody);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("X-NT-API-KEY", creds.getApiKey());
        headers.set("X-NT-TIMESTAMP", timestamp);
        headers.set("X-NT-NONCE", nonce);
        headers.set("X-NT-SIGNATURE", signature);
        if (token != null) {
            headers.setBearerAuth(token);
        }
        return headers;
    }

    private String toJson(Object body) {
        return objectMapper.writeValueAsString(body);
    }

    private static String hmacSha256Hex(String secret, String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(raw.length * 2);
            for (byte b : raw) {
                hex.append(String.format("%02x", b));
            }
            return hex.toString();
        } catch (Exception e) {
            throw new IllegalStateException("Erreur de signature HMAC NITA", e);
        }
    }

    private static String blankToDefault(String baseUrl) {
        return (baseUrl == null || baseUrl.isBlank()) ? DEFAULT_BASE_URL : baseUrl;
    }
}
