"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type FormStatus = { kind: "idle" | "error" | "success"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ kind: "idle", message: "" });
    setLoading(true);
    const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (!recipient) {
      setStatus({ kind: "error", message: "Form belum dapat mengirim pesan. Tambahkan NEXT_PUBLIC_CONTACT_EMAIL di .env.local." });
      setLoading(false);
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`Nama: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setStatus({ kind: "success", message: "Aplikasi email Anda sedang dibuka untuk mengirim pesan." });
    form.reset();
    setLoading(false);
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="form-pair">
        <label>Nama<input name="name" autoComplete="name" placeholder="Nama Anda" required minLength={2} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="nama@email.com" required /></label>
      </div>
      <label>Subjek<input name="subject" placeholder="Tentang apa pesan Anda?" required minLength={3} /></label>
      <label>Pesan<textarea name="message" rows={5} placeholder="Ceritakan ide atau pertanyaan Anda..." required minLength={10} /></label>
      <div className="form-submit-row">
        <button className="button button--primary" type="submit" disabled={loading}>{loading ? "Preparing email..." : "Prepare email"}<span aria-hidden="true"><ArrowUpRight size={16} /></span></button>
        <p className={`form-status form-status--${status.kind}`} role="status" aria-live="polite">{status.message}</p>
      </div>
    </form>
  );
}
