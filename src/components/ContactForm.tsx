"use client";

import React, { useEffect, useRef, useState } from "react";

export const REQUEST_DEMO_EVENT = "portfolio:request-demo";

export function ContactForm() {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    let focusTimer: number | null = null;

    const prefillDemo = (projectName: string, delay = 360) => {
      setSubject(`Private Demo Request: ${projectName}`);
      setMessage(`Hi Adesina, I would love a quick walkthrough or live demo of ${projectName}.`);
      setStatus(null);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      if (focusTimer) window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, delay);
    };

    const params = new URLSearchParams(window.location.search);
    const demo = params.get("demo");
    if (demo) {
      prefillDemo(demo, 320);
    }

    const onRequestDemo = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        prefillDemo(customEvent.detail, 520);
      }
    };

    window.addEventListener(REQUEST_DEMO_EVENT, onRequestDemo);
    return () => {
      window.removeEventListener(REQUEST_DEMO_EVENT, onRequestDemo);
      if (focusTimer) window.clearTimeout(focusTimer);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    try {
      if (web3FormsKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            from_name: "Adesina Portfolio",
            subject: `[Portfolio] ${subject}`,
            name,
            email,
            message,
            botcheck: "",
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };

        if (!res.ok || !data.success) {
          setStatus({
            type: "error",
            text: data.message || "Could not send message right now. Please email adesinaisaiah100@gmail.com directly.",
          });
        } else {
          setStatus({
            type: "ok",
            text: "Message sent! Adesina will reply directly to your email.",
          });
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
        }
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

        if (!res.ok || !data.ok) {
          setStatus({
            type: "error",
            text: data.error || "Something went wrong. Please email adesinaisaiah100@gmail.com directly.",
          });
        } else {
          setStatus({
            type: "ok",
            text: data.message || "Message received! I will respond directly to your email.",
          });
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
        }
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error sending message. You can reach me directly at adesinaisaiah100@gmail.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="c-name">Your Name</label>
        <input
          ref={nameInputRef}
          id="c-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Alex Rivera"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input
          id="c-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="alex@company.com"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="c-subject">Topic / Private Demo Request</label>
        <input
          id="c-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Role inquiry or Private Demo"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="c-msg">Message</label>
        <textarea
          id="c-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, system, or walkthrough you need..."
          required
        />
      </div>
      <button type="submit" className="btn-dark-solid" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message →"}
      </button>
      {status && (
        <p
          role="status"
          style={{
            fontSize: "13px",
            fontWeight: 500,
            color: status.type === "ok" ? "#15803d" : "#b91c1c",
          }}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}
