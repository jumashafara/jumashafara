"use client";

import { BotTrap, Field, FormEnd } from "@/components/Field";
import { useMessage } from "@/lib/useMessage";

const TOPICS: [string, string][] = [
  ["project", "A project"],
  ["role", "A data science role"],
  ["teaching", "A course or training"],
  ["other", "Something else"],
];

export function ContactForm({ about }: { about?: string }) {
  const { submit, sending, errors, sent } = useMessage();

  if (sent) {
    return (
      <div role="status">
        <h2 className="text-3xl">I have your message</h2>
        <p className="mt-4">I will reply to the email address you gave.</p>
      </div>
    );
  }

  // The first option is the one that starts chosen.
  const topics = [...TOPICS].sort((a, b) => Number(b[0] === about) - Number(a[0] === about));
  return (
    <form onSubmit={submit} className="relative space-y-6">
      <Field label="What is it about?" name="topic" options={topics} error={errors.topic} />
      <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Message" name="message" rows={6} error={errors.message} />
      <BotTrap />
      <FormEnd label="Send" sending={sending} error={errors.form} />
    </form>
  );
}
