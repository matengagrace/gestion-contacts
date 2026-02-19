import React, { useState } from "react";
import "./Contact-form.css";
import Contact_list from "../contact-list/Contact-list";

function Contact_form({onAddContact, onUpdateContact}) {

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");


  const Submit = (e) => {
    e.preventDefault();
    if(!nom ||!prenom || !email || !phone){
      return;
    }

    onAddContact({ nom: nom, prenom: prenom, email: email, phone: phone });

    setNom("");
    setPrenom("");
    setEmail("");
    setPhone("");

  };
  

  return (
    <div className="contact-form">
      <div className="form-container">
        <h2>Ajouter nouvel contact</h2>
        <form onSubmit={Submit}>
          <div className="infos">
            <div className="contact-input">
              <label htmlFor="nom">Nom:</label>
              <input
                type="text"
                id="nom"
                placeholder="Entrer le nom" value={nom}
                onChange={(e) => {
                  setNom(e.target.value);
                }}
              /> 
            </div>
            <div className="contact-input">
              <label htmlFor="prenom">Prenom:</label>
              <input
                type="text"
                id="prenom"
                placeholder="Entrer le prenom" value={prenom}
                onChange={(e) => {
                  setPrenom(e.target.value);
                }}
              />
            </div>
            <div className="contact-input">
              <label htmlFor="email">Email:</label>
              <input
                type="text"
                id="email"
                placeholder="Entrer l'email" value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className="contact-input">
              <label htmlFor="phone">Telephone:</label>
              <input
                type="text"
                id="phone"
                placeholder="Entrer le telephone" value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                }}
              />
            </div>
            <button type="submit">Envoyer</button>
          </div>
        </form>
      </div>
      
    </div>
  );
}

export default Contact_form;
