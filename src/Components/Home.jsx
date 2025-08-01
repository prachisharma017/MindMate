import React, { useState } from "react";
import "./Home.css";

const Home = () => {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <div className="home-container">
      
      <div className="home-header">
        <h1>Your AI-Powered Companion for Mental Well-being</h1>
        <p>Manage stress, anxiety, and negative thoughts with CBT and mindfulness techniques.</p>
        <button
          className="home-button"
          onClick={() => setShowChatbot(true)}
        >
          Get Started
        </button>
      </div>

      
      <div className="home-cards">
        
        <div className="home-card">
          <h3>CBT Techniques</h3>
          <p>Learn to identify and reframe negative thought patterns.</p>
        </div>

        
        <div className="home-card">
          <h3>Mindfulness Practices</h3>
          <p>Discover peaceful breathing exercises and grounding techniques.</p>
        </div>

       
        <div className="home-card">
          <h3>24/7 Support</h3>
          <p>Access our AI assistant anytime for emotional support.</p>
        </div>
      </div>

      
      {showChatbot && (
        <div className="chatbot-container">
           {/* <iframe
             src="https://app.vectorshift.ai/chatbots/embedded/673c7a03750bf315d739ab54?openChatbot=true"
             width="100%"
             height="100%"
             style={{ border: "none" }}
             allow="clipboard-read; clipboard-write; microphone"
           ></iframe> */}

<iframe
  src="https://app.vectorshift.ai/chatbots/embedded/673c7a03750bf315d739ab54?openChatbot=true"
  width="100%"
  height="100%"
  style={{ border: "none" }}
  allow="clipboard-read; clipboard-write; microphone"
/>

          <button
            className="chatbot-close-button"
            onClick={() => setShowChatbot(false)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;

