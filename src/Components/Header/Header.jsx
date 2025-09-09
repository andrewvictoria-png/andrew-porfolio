import React from 'react';
import './Header.css';
import profile from '../../assets/profile.jpg';

function Header() {
  return (
    <header className="header">
      <img src={profile} alt="Andrew Victoria" className="profile-pic" />
      <h1>Andrew Victoria</h1>
      <p>Web Developer</p>
    </header>
  );
}

export default Header;
