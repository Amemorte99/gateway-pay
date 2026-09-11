package td.gateway.pay.gatewaypay.config;

import lombok.RequiredArgsConstructor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

import java.net.InetAddress;
import java.time.Duration;

@Configuration
@RequiredArgsConstructor
public class RestTemplateConfig {

    private final AirtelConfig airtelConfig;

    @Bean
    public RestTemplate restTemplate(RestTemplateBuilder builder) {
        // Force IPv4 (utile si ta machine a de l'IPv6 et qu'Airtel ne voit que l'IPv4)
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory() {
            @Override
            protected void prepareConnection(java.net.HttpURLConnection connection, String httpMethod)
                    throws java.io.IOException {
                super.prepareConnection(connection, httpMethod);
                // Rien de spécial ici, mais on garde la factory pour customiser plus tard
            }
        };
        factory.setConnectTimeout((int) Duration.ofSeconds(30).toMillis());
        factory.setReadTimeout((int) Duration.ofSeconds(30).toMillis());

        return builder
                .requestFactory(() -> factory)
                .build();
    }
}