import React, { useState } from "react";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [contacts, setContacts] = useState([]);

  function handleAddContact(contact) {
    setContacts(prev => [contact, ...prev]);
  }

  return (
    <div className="container">
      <h1>Contact Card Manager</h1>
      <ContactForm onAdd={handleAddContact} />

      <section className="list">
        <h2>Saved Contacts ({contacts.length})</h2>
        {contacts.length === 0 ? (
          <p>No contacts yet — add one!</p>
        ) : (
          contacts.map((c, idx) => (
            <div className="card" key={idx}>
              <strong>{c.name}</strong>
              <div>{c.email}</div>
              <div>{c.phone || "—"}</div>
              <div>Age: {c.age || "—"}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
