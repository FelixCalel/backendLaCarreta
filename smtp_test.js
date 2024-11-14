// Importar nodemailer
const nodemailer = require('nodemailer');

// Configuración del transportador SMTP
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com', // Asegúrate de que esta configuración coincida con tus variables de entorno
  port: 465,
  secure: true, // true para 465, false para otros puertos
  auth: {
    user: 'correodepruebaspopoyan@gmail.com',
    pass: 'vwji tgrx etzg grdo'
  }
});

// Opciones del correo electrónico
const mailOptions = {
  from: 'correodepruebaspopoyan@gmail.com',
  to: 'destinatario@example.com', // Cambia esto al destinatario real
  subject: 'Correo de prueba',
  text: 'Este es un correo de prueba enviado desde Node.js',
  html: '<p>Este es un correo de prueba enviado desde <b>Node.js</b></p>'
};

// Enviar el correo electrónico
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log('Error al enviar el correo:', error);
  } else {
    console.log('Correo enviado: ' + info.response);
  }
});
