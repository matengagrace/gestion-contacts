import React from "react";
import "./Header.css";
import logo from "../../images/google_code.xaml.svg";

function Header({ onSearch }) {
  return (
    <div className="nav-container">
      <di className="content header">
        <h1>Gestion des Contacts</h1>

        <div className="menu">
          <ul>
            <li>
              <input type="text" placeholder="Recherche..." onChange={(e) => onSearch(e.target.value)} />
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
            <li>
              <a href="#">Liste Contact</a>
            </li>
          </ul>
        </div>
      </di>
    </div>
  );
}

export default Header;
