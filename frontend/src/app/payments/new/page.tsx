import { Suspense } from "react";
import { PaymentForm } from "./payment-form";

export default function NewPaymentPage() {
  return (
    <Suspense fallback={null}>
      <PaymentForm />
    </Suspense>
  );
}
