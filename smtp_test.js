require('dotenv').config(); // Carga las variables de entorno desde el archivo .env
const nodemailer = require('nodemailer');

// Configuración del transporte SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports like 587
  auth: {
    user: process.env.SMTP_USER, 
    pass: process.env.SMTP_PASS,
  },
});

// Opciones de correo
const mailOptions = {
  from: process.env.SMTP_MAIL,
  to: 'correodepruebaspopoyan@gmail.com', // Reemplaza con un correo real para recibir la prueba
  subject: 'Correo de Prueba',
  text: 'Este es un correo de prueba enviado desde Node.js usando nodemailer.',
};

// Enviar el correo
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error al enviar el correo:', error);
  }
  console.log('Correo enviado: %s', info.messageId);
  console.log('Vista previa de URL: %s', nodemailer.getTestMessageUrl(info));
});
