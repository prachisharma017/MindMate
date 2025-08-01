// import React, { useState } from 'react';
// import styles from './Contact.module.css';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     feedbackType: 'Suggestion',
//     detailedFeedback: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Feedback submitted:', formData);
//     alert('Thank you for your feedback!');
//     setFormData({
//       name: '',
//       email: '',
//       feedbackType: 'Suggestion',
//       detailedFeedback: '',
//     });
//   };

//   return (
//     <div className={styles.container}>
//       <h1>Submit Feedback</h1>
//       <form onSubmit={handleSubmit}>
//         <div className={styles.formGroup}>
//           <label htmlFor="name">Name:</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Your Name"
//             required
//           />
//         </div>

//         <div className={styles.formGroup}>
//           <label htmlFor="email">Email:</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Your Email"
//             required
//           />
//         </div>

//         <div className={styles.formGroup}>
//           <label htmlFor="feedbackType">Feedback Type:</label>
//           <select
//             id="feedbackType"
//             name="feedbackType"
//             value={formData.feedbackType}
//             onChange={handleChange}
//           >
//             <option value="Suggestion">Suggestion</option>
//             <option value="Complaint">Complaint</option>
//             <option value="Compliment">Compliment</option>
//             <option value="Bug Report">Bug Report</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>

//         <div className={styles.formGroup}>
//           <label htmlFor="detailedFeedback">Detailed Feedback:</label>
//           <textarea
//             id="detailedFeedback"
//             name="detailedFeedback"
//             value={formData.detailedFeedback}
//             onChange={handleChange}
//             placeholder="Enter your feedback here..."
//             rows="5"
//             required
//           />
//         </div>

//         <button type="submit" className={styles.submitButton}>
//           Submit Feedback
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Contact;





import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedbackType: 'Suggestion',
    detailedFeedback: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch('http://localhost:5000/api/send-email', {

      // const response = await fetch('http://localhost:5000/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert('Thank you for your feedback!');
        console.log('Server response:', result);
        setFormData({
          name: '',
          email: '',
          feedbackType: 'Suggestion',
          detailedFeedback: '',
        });
      } else {
        alert('Failed to send email: ' + result.error);
        console.error('Email send failed:', result);
      }
    } catch (error) {
      alert('Something went wrong. Please try again later.');
      console.error('Error sending email:', error);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Submit Feedback</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="feedbackType">Feedback Type:</label>
          <select
            id="feedbackType"
            name="feedbackType"
            value={formData.feedbackType}
            onChange={handleChange}
          >
            <option value="Suggestion">Suggestion</option>
            <option value="Complaint">Complaint</option>
            <option value="Compliment">Compliment</option>
            <option value="Bug Report">Bug Report</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="detailedFeedback">Detailed Feedback:</label>
          <textarea
            id="detailedFeedback"
            name="detailedFeedback"
            value={formData.detailedFeedback}
            onChange={handleChange}
            placeholder="Enter your feedback here..."
            rows="5"
            required
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default Contact;
