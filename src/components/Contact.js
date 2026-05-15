import React from "react";
import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>

      <form action="https://formspree.io/f/yourID" method="POST">
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message"></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;