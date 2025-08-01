import React from 'react';

const About = () => {
  return (
    <div 
      style={{
        padding: '20px',
        maxWidth: '800px',
        margin: 'auto',
        fontFamily: 'Arial, sans-serif',
        color: '#2E4973',
        backgroundColor: '#f8f8f8', // Box background color
        borderRadius: '10px', // Rounded corners for the box
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)', // Subtle shadow for the box
      }}
    >
      {/* <h1 style={{ textAlign: 'center', fontSize: '40px', marginBottom: '20px', fontWeight: 'bold' }}>About Us</h1> */}
      <h2 style={{ fontSize: '28px', marginBottom: '15px' }}>Our Mission</h2>
      <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666' }}>
        In today's fast-paced world, mental health challenges like stress, anxiety, and depression are increasingly common.
        Our chatbot is designed to bridge the gap between professional therapy and self-help, empowering individuals to take
        control of their mental well-being anytime, anywhere.
      </p>
      <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666' }}>
        We believe everyone deserves access to affordable, personalized mental health resources. By combining psychology principles
        with cutting-edge AI technology, we aim to make emotional support accessible to everyone, regardless of their location or
        circumstances.
      </p>
      <h2 style={{ fontSize: '28px', marginBottom: '15px' }}>Who We Are For</h2>
      <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666' }}>
        Whether you're:
      </p>
      <ul style={{ fontSize: '18px', lineHeight: '1.6', color: '#666', paddingLeft: '20px' }}>
        <li>Feeling overwhelmed by stress, anxiety, or life challenges,</li>
        <li>Looking for a convenient way to track and improve your mood,</li>
        <li>Interested in mindfulness and self-care tools,</li>
        <li>Or simply seeking a supportive space to express your thoughts—</li>
      </ul>
      <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666' }}>
        Our chatbot is here for you. While it's not a substitute for professional therapy, it's a valuable companion for self-improvement
        and daily emotional care.
      </p>
    </div>
  );
};

export default About;
