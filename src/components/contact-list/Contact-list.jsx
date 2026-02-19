import React from "react";
import "./Contact-list.css";
import Contact_card from "../contact-card/Contact-card";

function Contact_list({ contacts,onDeleteContact, onUpdateContact }) {
    return (
        <div className="contact-form">
            <div className="list-container">
                <h2>Liste des contacts</h2>
                <div className="content">
                    {contacts.map((contact, index) => (<Contact_card contact={contact} onDelete={() => onDeleteContact(index)} onUpdate={(updatedContact) => onUpdateContact(index, updatedContact)} />))}
                </div>
            </div>
        </div>
    )
}

export default Contact_list;