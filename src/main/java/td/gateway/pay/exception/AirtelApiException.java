package td.gateway.pay.exception;

public class AirtelApiException extends PaymentGatewayException {
    public AirtelApiException(String message) { super(message); }
    public AirtelApiException(String message, Throwable cause) { super(message, cause); }
}
