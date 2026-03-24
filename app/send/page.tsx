
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function EmailSender() {
  const [heading, setHeading] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmails = async () => {
    try {
      if (!heading || !message) {
        alert("Enter heading and message");
        return;
      }

      setLoading(true);

      const res = await fetch("/api/get-students");

      if (!res.ok) {
        throw new Error("API not working");
      }

      const { emails } = await res.json();

      if (!emails || emails.length === 0) {
        throw new Error("No emails found");
      }

      const students = emails.slice(0, 3);

      for (const email of students) {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
          {
            to_email: email,
            heading,
            message,
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
        );
      }

      alert("Emails sent successfully");
      setHeading("");
      setMessage("");
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Send Message</h2>

      <input
        type="text"
        placeholder="Heading"
        value={heading}
        onChange={(e) => setHeading(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      <button onClick={sendEmails} disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}
