import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";
import "./components/styles.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  // ADD CONTACT
  const addContact = (contact) => {
    if (!contact.name) return;
    setContacts([...contacts, { ...contact, id: Date.now() }]);
  };

  // DELETE
  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  // EDIT
  const editContact = (updated) => {
    setContacts(
      contacts.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  // FILTER
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Contact Manager</h1>

      <SearchBar setSearch={setSearch} />

      <ContactForm addContact={addContact} />

      <ContactList
        contacts={filteredContacts}
        deleteContact={deleteContact}
        editContact={editContact}
      />
    </div>
  );
}

export default App;