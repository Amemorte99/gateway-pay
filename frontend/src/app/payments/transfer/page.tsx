import { Suspense } from "react";
import { TransferForm } from "./transfer-form";

export default function TransferPage() {
  return (
    <Suspense fallback={null}>
      <TransferForm />
    </Suspense>
  );
}
