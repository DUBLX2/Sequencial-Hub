// src/pages/Contact.js
// Sends the form to the backend, and only says "sent" if the backend confirms it.

import React, { useState } from 'react';

// Where the backend lives. When deployed, set REACT_APP_API_URL to its real address.
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const EMAIL = 'sequencialreviews@gmail.com'; // backup if sending fails
const empty = { name: '', email: '', message: '' };

const styles = `
  .contact { max-width: 600px; margin: 0 auto; padding: 24px 16px; }
  .contact label { display: block; font-weight: bold; margin-bottom: 16px; }
  .contact input, .contact textarea { display: block; width: 100%; box-sizing: border-box; margin-top: 6px; padding: 12px;
    font: inherit; border: 2px solid #ddd; border-radius: 6px; transition: border-color .2s, box-shadow .2s; }
  .contact input:focus, .contact textarea:focus { outline: none; border-color: #0062cc; box-shadow: 0 0 0 4px rgba(0,98,204,.2); }
  .contact button { width: 100%; padding: 12px; border: 0; border-radius: 6px; background: #0062cc; color: #fff;
    font-weight: bold; cursor: pointer; transition: transform .1s; }
  .contact button:active { transform: scale(.97); }
  .contact button:disabled { background: #777; cursor: wait; }
  .result { margin-top: 16px; padding: 12px; border-radius: 6px; animation: appear .3s ease-out; }
  .ok { background: #d4edda; color: #155724; }
  .bad { background: #f8d7da; color: #721c24; }
  @keyframes appear { from { opacity: 0; transform: translateY(-8px); } }
  @media (prefers-reduced-motion: reduce) { .result, .contact button { animation: none; transition: none; } }
`;

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(''); // '', 'sending', 'sent' or 'failed'

  // One function updates whichever box is being typed in.
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); // stop the browser reloading the page
    setStatus('sending');
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('Server rejected the message');
      setForm(empty);
      setStatus('sent');
    } catch {
      setStatus('failed'); // the typed message stays in the boxes
    }
  };

  return (
    <section className="contact">
      <style>{styles}</style>
      <h1>Contact Us</h1>
      <p>Get in touch with Sequencial Reviews. We'd love to hear from you!</p>
      <form onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={change} required maxLength={100} /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required maxLength={200} /></label>
        <label>Message<textarea name="message" rows="6" value={form.message} onChange={change} required maxLength={2000} /></label>
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
      </form>
      {status === 'sent' && <p className="result ok" role="status">Thank you! Your message has been received.</p>}
      {status === 'failed' && (
        <p className="result bad" role="alert">
          Your message was not sent. Please email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
    </section>
  );
}