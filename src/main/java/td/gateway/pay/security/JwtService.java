package td.gateway.pay.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Date;

@Slf4j
@Component
public class JwtService {

    private final SecretKey key;
    private final Duration validity;

    public JwtService(
            @Value("${admin.jwt.secret:}") String secret,
            @Value("${admin.jwt.validity-minutes:480}") long validityMinutes) {
        if (secret == null || secret.isBlank()) {
            log.warn("admin.jwt.secret n'est pas défini : une clé de signature éphémère est générée pour cette "
                    + "instance. Les sessions admin seront invalidées au redémarrage. Définissez ADMIN_JWT_SECRET "
                    + "en production.");
            this.key = Keys.hmacShaKeyFor(java.util.UUID.randomUUID().toString().repeat(2).getBytes(StandardCharsets.UTF_8));
        } else {
            this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        }
        this.validity = Duration.ofMinutes(validityMinutes);
    }

    public String issueToken(String subject) {
        Date now = new Date();
        return Jwts.builder()
                .subject(subject)
                .issuedAt(now)
                .expiration(new Date(now.getTime() + validity.toMillis()))
                .signWith(key)
                .compact();
    }

    public Date expirationOf(String token) {
        return parse(token).getExpiration();
    }

    public String subjectOf(String token) {
        return parse(token).getSubject();
    }

    private Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }
}
