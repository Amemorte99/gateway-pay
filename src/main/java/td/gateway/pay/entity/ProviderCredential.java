package td.gateway.pay.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import td.gateway.pay.domain.PaymentProvider;
import td.gateway.pay.domain.ProviderCategory;

import java.time.Instant;

@Entity
@Table(name = "provider_credential", uniqueConstraints = @UniqueConstraint(columnNames = "provider"))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProviderCredential {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true)
    private PaymentProvider provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ProviderCategory category;

    private String displayName;

    private String baseUrl;

    private String clientId;

    @Column(length = 1024)
    private String clientSecretCipher;

    @Column(length = 1024)
    private String apiKeyCipher;

    @Column(length = 1024)
    private String webhookSecretCipher;

    @Column(length = 1024)
    private String signingSecretCipher;

    @Column(nullable = false)
    private boolean enabled;

    @Column(nullable = false)
    private boolean payinEnabled;

    @Column(nullable = false)
    private boolean payoutEnabled;

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    private Instant updatedAt;
}
