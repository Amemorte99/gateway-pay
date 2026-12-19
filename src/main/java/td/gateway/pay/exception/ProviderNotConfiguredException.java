package td.gateway.pay.exception;

public class ProviderNotConfiguredException extends RuntimeException {
    public ProviderNotConfiguredException(String message) {
        super(message);
    }
}
