package td.gateway.pay.service.admin;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import td.gateway.pay.security.JwtService;

import java.util.Optional;

/**
 * A single admin account, configured via environment variables rather than
 * stored in the database — sufficient while there is one operator (ANTAVY)
 * managing provider integrations. Prefer ADMIN_PASSWORD_HASH (bcrypt) in any
 * real deployment; ADMIN_PASSWORD (plaintext) only exists for local/dev use.
 */
@Slf4j
@Service
public class AdminAuthService {

    private final String username;
    private final String passwordHash;
    private final String plainPassword;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AdminAuthService(
            @Value("${admin.username}") String username,
            @Value("${admin.password-hash:}") String passwordHash,
            @Value("${admin.password:}") String plainPassword,
            PasswordEncoder encoder,
            JwtService jwtService) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.plainPassword = plainPassword;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    @PostConstruct
    void warnIfMisconfigured() {
        if (passwordHash.isBlank() && plainPassword.isBlank()) {
            log.warn("Aucun mot de passe admin configuré (ADMIN_PASSWORD_HASH ou ADMIN_PASSWORD) : "
                    + "l'espace admin restera inaccessible tant que l'un des deux n'est pas défini.");
        } else if (!plainPassword.isBlank()) {
            log.warn("ADMIN_PASSWORD (mot de passe en clair) est utilisé pour l'authentification admin : "
                    + "à réserver au développement, utilisez ADMIN_PASSWORD_HASH (bcrypt) en production.");
        }
    }

    public Optional<String> login(String candidateUsername, String candidatePassword) {
        if (!username.equals(candidateUsername)) {
            return Optional.empty();
        }
        boolean matches;
        if (!passwordHash.isBlank()) {
            matches = encoder.matches(candidatePassword, passwordHash);
        } else if (!plainPassword.isBlank()) {
            matches = plainPassword.equals(candidatePassword);
        } else {
            matches = false;
        }
        return matches ? Optional.of(jwtService.issueToken(username)) : Optional.empty();
    }
}
