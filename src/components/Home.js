import React from 'react';
import './Home.css';
import profileImage from '../assets/profile.jpg';

function Home() {
  return (
    <section id="home">
      <img src={profileImage} alt="Mark Otinga" className="profile-img" />
      <h1>Hi, I’m <span style={{ color: '#00bfff' }}>Mark Otinga</span> 👋</h1>
      <p>I’m passionate about building <strong>beautiful</strong> and <strong>functional</strong> web experiences.</p>
    </section>
  );
}

export default Home;
