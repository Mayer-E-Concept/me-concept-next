"use client";
import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { EMAIL_CODES, contactEmail } from "@/lib/contact-email";

// În HTML-ul de la server adresa nu apare întreagă: „@” vine din CSS (.pe-at în
// globals.css), deci oamenii o văd și fără JavaScript. Linkul mailto apare abia în browser.
const noopSubscribe = () => () => {};
const AT = EMAIL_CODES.indexOf(64);

export function ProtectedEmail({ style, hoverColor }: { style?: CSSProperties; hoverColor?: string }) {
  // false pe server și la hidratare, true după montarea în browser
  const inBrowser = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [hover, setHover] = useState(false);

  if (!inBrowser) {
    return (
      <span style={style}>
        {String.fromCharCode(...EMAIL_CODES.slice(0, AT))}
        <span className="pe-at" />
        {String.fromCharCode(...EMAIL_CODES.slice(AT + 1))}
      </span>
    );
  }

  const address = contactEmail();
  return (
    <a
      href={`mailto:${address}`}
      style={hover && hoverColor ? { ...style, color: hoverColor } : style}
      onMouseEnter={hoverColor ? () => setHover(true) : undefined}
      onMouseLeave={hoverColor ? () => setHover(false) : undefined}
    >
      {address}
    </a>
  );
}
