import React, { useState } from "react";
import "./Contact-card.css";

function Contact_card({ contact,onDelete , onUpdate}) {
  return (
    <div className="card-container">
      <div className="card">
        <p>
          <span>Nom:</span> {contact.nom}
        </p>
        <p>
          <span>Prenom:</span> {contact.prenom}
        </p>
        <p>
          <span>Email:</span> {contact.email}
        </p>
        <p>
          <span>Telephone:</span> {contact.phone}
        </p>
        <div>
          <button className="supprimer modifier" onClick={() => onUpdate(contact)}>Modifier</button>
          <button className="supprimer" onClick={onDelete}>Supprimer</button>
        </div>
      </div>
    </div>
  );
}

export default Contact_card;
