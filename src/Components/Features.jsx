import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      title: 'Personalized Emotional Support',
      description: 'Our AI-powered chatbot provides customized responses based on your unique emotional needs, helping you feel understood and supported.',
    },
    {
      title: '24/7 Availability for Our Customer',
      description: 'Access emotional support at any time, whether it’s day or night, from the comfort of your home.',
    },
    {
      title: 'CBT & Mindfulness Techniques',
      description: 'Learn and practice cognitive-behavioral therapy (CBT) techniques and mindfulness exercises to manage stress, anxiety, and negative emotions.',
    },
    {
      title: 'Mood Tracking',
      description: 'Track your emotional journey over time to better understand your moods, triggers, and progress.',
    },
    {
      title: 'Confidential & Safe',
      description: 'Your privacy is our priority. All conversations with the chatbot are confidential, ensuring a safe space for expressing your thoughts.',
    },
    {
      title: 'Accessible Anywhere',
      description: 'Use our chatbot anytime and anywhere, whether on your phone, tablet, or desktop, ensuring support is always within reach.',
    },
    {
      title: 'User-Friendly Interface',
      description: 'Our chatbot is designed to be simple and easy to navigate, making it accessible for users of all ages.',
    },
    {
      title: 'Helpful Resources & Tips',
      description: 'Receive curated mental health resources, including articles, exercises, and tips that are tailored to your needs.',
    },
    {
      title: 'Guided Journaling',
      description: 'Engage in guided journaling sessions with prompts tailored to your emotional state, helping you reflect, process your feelings, and foster self-awareness',
    },
  ];

  return (
    <div className="features-container">
      {/* <h1 className="features-title">Features</h1> */}
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <h2 className="feature-title">{feature.title}</h2>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
