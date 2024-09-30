# La Carreta - E-commerce Backend

Este repositorio contiene el backend del proyecto de comercio electrónico "La Carreta", desarrollado con Node.js y utilizando Express.js como framework principal. Este backend maneja las API necesarias para el funcionamiento del frontend, gestionando la lógica del negocio, la autenticación y el acceso a la base de datos.

## Tecnologías Principales
Node.js
Express.js
PostgreSQL (o cualquier base de datos configurada)
JWT para autenticación
Mongoose (si se utiliza MongoDB)
Nodemailer para gestión de correos
dotenv para gestión de variables de entorno
Prisma (generar modelos para las tablas de la DB)

## Instalación y Configuración
Sigue los pasos a continuación para instalar y ejecutar el backend en tu entorno local.

1. Clonar el repositorio
Clona este repositorio en tu máquina local usando el siguiente comando:

git clone http://10.111.102.10:3000/desa05/Backend_La_Carreta

2. Instalar dependencias
Ejecuta el siguiente comando para instalar todas las dependencias necesarias:

npm install

3. Configurar variables de entorno
Copia el archivo .env.template y renómbralo a .env. Llena las variables necesarias, como las claves de acceso a la base de datos y las claves secretas para JWT, correos, entre otras.

4. Ejecutar el servidor
Una vez configurado, ejecuta el siguiente comando para levantar el servidor:

npm run dev

El servidor estará disponible en http://localhost:3000.

5. Scripts disponibles
npm run dev: Levanta el servidor en modo de desarrollo.
npm start: Levanta el servidor en modo de producción.