import type { CSSProperties, ReactNode } from "react";
import { ProtectedEmail } from "@/components/protected-email";
import { contactEmail } from "@/lib/contact-email";

/** Înlocuiește adresa de contact dintr-un text simplu cu varianta protejată (merge și pe server). */
export function withProtectedEmail(text: string, style?: CSSProperties): ReactNode {
  const address = contactEmail();
  if (!text.includes(address)) return text;
  return text
    .split(address)
    .flatMap((part, i) => (i === 0 ? [part] : [<ProtectedEmail key={i} style={style} />, part]));
}
