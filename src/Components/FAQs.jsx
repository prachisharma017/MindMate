import React from 'react';
import './FAQs.css';

const FAQs = () => {
  const faqs = [
    {
      question: "What is MindMate?",
      answer: "MindMate is an AI-powered chatbot designed to help users manage stress, anxiety, and negative thoughts through Cognitive Behavioral Therapy (CBT) and mindfulness techniques."
    },
    {
      question: "Is the chatbot a substitute for professional therapy?",
      answer: "No, the chatbot is not a substitute for professional therapy. It is a self-help tool to provide emotional support and practical techniques to manage mental well-being. For serious mental health concerns, please consult a licensed therapist or mental health professional."
    },
    {
      question: "Is the chatbot available 24/7?",
      answer: "Yes, the chatbot is available 24/7, so you can access emotional support and mental health resources anytime, anywhere."
    },
    {
      question: "How does MindMate personalize its responses?",
      answer: "MindMate uses advanced AI algorithms to analyze your input and provide tailored responses based on your emotional state and specific needs."
    },
    {
      question: "Can I track my emotional progress with the chatbot?",
      answer: "Yes, MindMate allows you to track your moods and emotional progress over time, helping you identify patterns and triggers."
    },
    {
      question: "Is MindMate free to use?",
      answer: "Yes, MindMate is fully free to use. We believe in making mental health support accessible to everyone, so all users can benefit from the core features of the chatbot at no cost."
    },
    {
      question: "How can I provide feedback or report an issue?",
      answer: "You can share feedback or report issues through the Feedback section on our website. Alternatively, you can contact us directly at mindmate467@gmail.com."
    },
    {
      question: "Can I use MindMate on my phone?",
      answer: "Yes, MindMate is mobile-friendly and can be accessed on phones, tablets, and desktops for your convenience."
    },
    {
      question: "What techniques does the chatbot use to help with mental well-being?",
      answer: "The chatbot provides Cognitive Behavioral Therapy (CBT) techniques, mindfulness exercises, breathing techniques, and grounding practices to help manage stress and anxiety effectively."
    },
    {
      question: "Is there a limit to how much I can chat with the bot?",
      answer: "No, there is no limit! You can interact with the chatbot as much as you need."
    },
    {
        question: "Can I send voice messages to the chatbot?",
        answer: "Yes, MindMate supports voice messaging. You can interact with the chatbot using your voice for a more natural and convenient experience. Simply enable microphone access to start speaking."

    },
    {
      question: "How do I reset or delete my chatbot conversation history?",
      answer: "You can reset or delete your conversation history by going to your account settings and selecting the 'Clear Chat History' option."
    },
    {
      question: "Can the chatbot understand multiple languages?",
      answer: "Currently, the chatbot supports [list of languages you provide, e.g., English, Hindi]. We are working on adding more language options soon!"
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach us via email at mindmate467@gmail.com or through the Contact page on our website."
    },
  ];

  return (
    <div className="faqs-container">
      <h1 className="faqs-title">Frequently Asked Questions</h1>
      <div className="faqs-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3 className="faq-question">{faq.question}</h3>
            <p className="faq-answer">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
