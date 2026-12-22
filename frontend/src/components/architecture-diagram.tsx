export function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 520 280"
      role="img"
      aria-label="Le client appelle Gateway-Pay, qui route vers Airtel Money aujourd'hui et pourra router vers Flooz demain"
      className="h-auto w-full max-w-md"
    >
      <defs>
        <marker
          id="arrow-solid"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="var(--color-primary)" />
        </marker>
        <marker
          id="arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="var(--color-muted)" />
        </marker>
      </defs>

      {/* Client -> Gateway-Pay */}
      <line
        x1="130"
        y1="148"
        x2="196"
        y2="148"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        markerEnd="url(#arrow-solid)"
      />
      {/* Gateway-Pay -> Airtel Money (live) */}
      <line
        x1="340"
        y1="128"
        x2="396"
        y2="76"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        markerEnd="url(#arrow-solid)"
      />
      {/* Gateway-Pay -> Flooz (planned) */}
      <line
        x1="340"
        y1="170"
        x2="396"
        y2="212"
        stroke="var(--color-muted)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        markerEnd="url(#arrow-muted)"
      />

      {/* Client node */}
      <rect x="20" y="118" width="110" height="60" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" />
      <text x="75" y="144" textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--color-foreground)">
        Client
      </text>
      <text x="75" y="162" textAnchor="middle" fontSize="10" fill="var(--color-muted)" fontFamily="var(--font-ledger-mono)">
        /api/payments
      </text>

      {/* Gateway-Pay node */}
      <rect x="196" y="100" width="146" height="96" rx="3" fill="var(--color-primary)" />
      <text x="269" y="138" textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--color-primary-foreground)">
        Gateway-Pay
      </text>
      <text
        x="269"
        y="158"
        textAnchor="middle"
        fontSize="9.5"
        fill="var(--color-primary-foreground)"
        fontFamily="var(--font-ledger-mono)"
        opacity="0.8"
      >
        PaymentGatewayRegistry
      </text>
      <text
        x="269"
        y="174"
        textAnchor="middle"
        fontSize="9.5"
        fill="var(--color-primary-foreground)"
        fontFamily="var(--font-ledger-mono)"
        opacity="0.8"
      >
        resolve(provider)
      </text>

      {/* Airtel Money node (live) */}
      <rect x="396" y="46" width="112" height="56" rx="3" fill="var(--color-surface)" stroke="var(--color-success)" />
      <text
        x="452"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="500"
        fill="var(--color-foreground)"
        fontFamily="var(--font-ledger-mono)"
      >
        AIRTEL_MONEY
      </text>
      <text x="452" y="84" textAnchor="middle" fontSize="10" fill="var(--color-success)">
        en production
      </text>

      {/* Flooz node (planned) */}
      <rect
        x="396"
        y="184"
        width="112"
        height="56"
        rx="3"
        fill="var(--color-surface)"
        stroke="var(--color-border)"
        strokeDasharray="3 3"
      />
      <text
        x="452"
        y="206"
        textAnchor="middle"
        fontSize="11"
        fontWeight="500"
        fill="var(--color-muted)"
        fontFamily="var(--font-ledger-mono)"
      >
        FLOOZ
      </text>
      <text x="452" y="222" textAnchor="middle" fontSize="10" fill="var(--color-muted)">
        en préparation
      </text>
    </svg>
  );
}
