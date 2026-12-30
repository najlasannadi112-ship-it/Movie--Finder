import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="container page-section contact-section">
      <p className="eyebrow">RESTONS EN CONTACT</p>
      <h1>Contactez-nous</h1>
      <p className="page-intro">Une question ou une suggestion ? Envoyez-nous un message.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Nom complet<input name="name" value={form.name} onChange={handleChange} required placeholder="Votre nom" /></label>
        <label>Adresse e-mail<input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="exemple@email.com" /></label>
        <label>Message<textarea name="message" value={form.message} onChange={handleChange} required rows="5" placeholder="Votre message..." /></label>
        <button className="primary-button" type="submit">Envoyer le message</button>
        {sent && <p className="success-message" role="status">Merci ! Votre formulaire a été envoyé (démo).</p>}
      </form>
    </section>
  );
}