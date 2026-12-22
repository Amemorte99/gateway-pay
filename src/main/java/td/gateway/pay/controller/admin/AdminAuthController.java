package td.gateway.pay.controller.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import td.gateway.pay.dto.admin.AdminLoginRequest;
import td.gateway.pay.dto.admin.AdminLoginResponse;
import td.gateway.pay.security.JwtService;
import td.gateway.pay.service.admin.AdminAuthService;

@RestController
@RequestMapping("/api/admin/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminAuthService adminAuthService;
    private final JwtService jwtService;

    @PostMapping("/login")
    public ResponseEntity<AdminLoginResponse> login(@RequestBody AdminLoginRequest request) {
        return adminAuthService.login(request.getUsername(), request.getPassword())
                .map(token -> ResponseEntity.ok(AdminLoginResponse.builder()
                        .token(token)
                        .expiresAt(jwtService.expirationOf(token).toInstant())
                        .build()))
                .orElseGet(() -> ResponseEntity.status(401).build());
    }
}
