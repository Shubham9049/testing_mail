import React, { useState } from "react";

const BrevoMailer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const BREVO_API_KEY = import.meta.env.VITE_BREVO_API_KEY;

  const sendEmail = async () => {
    if (!email.trim()) {
      alert("Please enter an email");
      return;
    }

    if (!BREVO_API_KEY) {
      alert("Brevo API key missing in .env");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": BREVO_API_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: "UNIFY Test",
            email: "your_verified_sender_email@gmail.com", // ✅ must be verified in Brevo
          },
          to: [{ email }],
          subject: "✅ Test Email from React",
          htmlContent: `
            <h2>Hello 👋</h2>
            <p>This is a default test email sent from React using Brevo API.</p>
            <p>Email: <b>${email}</b></p>
          `,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log("Brevo API Error:", data);
        alert(data?.message || "Email failed");
        return;
      }

      console.log("Email Sent:", data);
      alert("✅ Email sent successfully!");
      setEmail("");
    } catch (err) {
      console.log(err);
      alert("❌ Request failed (Possible CORS issue)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 450 }}>
      <h2>Brevo Mail Sender (Frontend Testing)</h2>

      <input
        type="email"
        placeholder="Enter user email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginTop: "10px",
        }}
      />

      <button
        onClick={sendEmail}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          marginTop: "10px",
          cursor: "pointer",
        }}
      >
        {loading ? "Sending..." : "Send Default Email"}
      </button>
    </div>
  );
};

export default BrevoMailer;
