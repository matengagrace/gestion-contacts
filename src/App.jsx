import React, { useState } from "react";
import "./App.css";
import Header from "./components/header/Header";
import Contact_form from "./components/contact-form/Contact-form";
import Footer from "./components/footer/Footer";
import Contact_list from "./components/contact-list/Contact-list";
function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (contact) => {
    setContacts([...contacts, contact]);
  };

  const deleteContact = (index) => {
    const newContacts = contacts.filter((_, i) => i !== index);
    setContacts(newContacts);
  };
  
  const recherche = (term) => {
    const results = contacts.filter(contact =>
      contact.nom.toLowerCase().includes(term.toLowerCase()) ||
      contact.prenom.toLowerCase().includes(term.toLowerCase()) ||
      contact.email.toLowerCase().includes(term.toLowerCase()) ||
      contact.phone.includes(term)
    );
    setContacts(results);
  }

  const updateContact = (index, updatedContact) => {
    const newContacts = contacts.map((contact, i) =>
      i === index ? updatedContact : contact
    );
    setContacts(newContacts);
  };


  return (
    <>
      <div className="container">
        <div>
          <Header onSearch={recherche} />
          <Contact_form
            onAddContact={addContact}
            onUpdateContact={updateContact}
          />
          <Contact_list contacts={contacts} onDeleteContact={deleteContact} onUpdateContact={updateContact} />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
