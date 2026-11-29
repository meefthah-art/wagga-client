import { Suspense } from "react";
import PaymentStatus from "@/components/PaymentStatus";

export const metadata = { title: "Payment" };

export default function SuccessPage() {
  return <Suspense><PaymentStatus /></Suspense>;
}
