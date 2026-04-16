import React from "react";
import ContactCard from "./ContactCard";

function ContactList({ contacts, deleteContact, editContact }) {
  return (
    <div className="grid">
      {contacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        contacts.map((c) => (
          <ContactCard
            key={c.id}
            contact={c}
            deleteContact={deleteContact}
            editContact={editContact}
          />
        ))
      )}
    </div>
  );
}

export default ContactList;