package td.gateway.pay.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

@Configuration
public class RestTemplateConfig {

    private final AirtelConfig airtelConfig;

    public RestTemplateConfig(AirtelConfig airtelConfig) {
        this.airtelConfig = airtelConfig;
    }

    @Bean
    public RestTemplate restTemplate() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(airtelConfig.getTimeoutMs());
        factory.setReadTimeout(airtelConfig.getTimeoutMs());

        return new RestTemplate(factory);
    }
}