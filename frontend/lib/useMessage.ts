"use client";

import { useState } from "react";
import { API } from "./config";

/** Sends the contact form to the API. "Sent" shows only once the message is really saved. */
export function useMessage() {
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setErrors({});
    try {
      const response = await fetch(`${API}/messages/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (response.status === 201) {
        setSent(true);
      } else if (response.status === 400) {
        const body: Record<string, string[]> = await response.json();
        setErrors(Object.fromEntries(Object.entries(body).map(([field, messages]) => [field, String(messages)])));
        const first = Object.keys(body).map((name) => form.elements.namedItem(name)).find((el) => el instanceof HTMLElement);
        first?.focus();
      } else if (response.status === 429) {
        setErrors({ form: "Too many tries from this connection. Wait an hour, or send me an email." });
      } else {
        throw new Error(String(response.status));
      }
    } catch {
      setErrors({ form: "Your message was not sent. Check your connection and try again, or send me an email." });
    } finally {
      setSending(false);
    }
  }

  return { submit, sending, errors, sent };
}
