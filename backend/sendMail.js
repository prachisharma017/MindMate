require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post('/api/send-email', (req, res) => {
  const { name, email, feedbackType, detailedFeedback } = req.body;

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New Feedback: ${feedbackType}`,
    text: `
Name: ${name}
Email: ${email}
Feedback Type: ${feedbackType}
Message: ${detailedFeedback}
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
    //   return res.status(500).send('Email sending failed');
    return res.status(500).json({ error: 'Email sending failed' });

    }
    console.log('Email sent:', info.response);
    // res.send('Email sent successfully!');
    return res.status(200).json({ message: 'Email sent successfully!' });


  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
