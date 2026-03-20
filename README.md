# 🛒 Backend - La Carreta

### 📌 Descripción

Este repositorio contiene el **backend** del proyecto **"La Carreta"**, un sistema **E-Commerce** especializado en la **venta y distribución de productos de frutas y verduras**. Desarrollado con **Node.js** y **Express.js**, este backend maneja la **lógica del negocio**, la **gestión de usuarios y roles**, la **autenticación y seguridad**, y el **acceso a la base de datos mediante Prisma ORM**.

## 🛠️ **Tecnologías Utilizadas**


| Tecnología               | Propósito                              |
| ------------------------- | --------------------------------------- |
| **Node.js**               | Entorno de ejecución del backend       |
| **Express.js**            | Framework para construir APIs REST      |
| **PostgreSQL**            | Base de datos relacional                |
| **Prisma ORM**            | Mapeo objeto-relacional para PostgreSQL |
| **JWT (Json Web Tokens)** | Autenticación segura                   |
| **Bcrypt.js**             | Encriptación de contraseñas           |
| **Nodemailer**            | Envio de correos electrónicos          |
| **Firebase Admin**        | Autenticación y almacenamiento         |
| **dotenv**                | Gestión de variables de entorno        |
| **Docker**                | Contenedores para el despliegue         |

## 📂 **Estructura del Proyecto**

```
Backend_La_Carreta/
├── src/
│   ├── config/              # Configuraciones generales
│   ├── controllers/         # Lógica de negocio (Manejo de rutas)
│   ├── middlewares/         # Middleware de autenticación y validaciones
│   ├── models/              # Modelos Prisma para la base de datos
│   ├── routes/              # Definición de rutas para cada módulo
│   ├── services/            # Servicios reutilizables (email, autenticación, etc.)
│   ├── store/               # Redux Store y slices para gestión de estado
│   ├── utils/               # Utilidades generales
│   ├── app.ts               # Archivo principal de Express
│   ├── server.ts            # Punto de entrada del backend
│
├── .env                     # Variables de entorno
├── docker-compose.yml        # Archivo para gestionar contenedores Docker
├── package.json              # Dependencias y scripts del proyecto
├── tsconfig.json             # Configuración de TypeScript
└── README.md                 # Documentación
```

## 🚀 **Instalación y Configuración**

### **1️⃣ Clonar el repositorio**

```sh
$ git clone http://10.111.102.10:3000/desa05/Backend_La_Carreta
    #o
$ git clone https://desarrollo110@bitbucket.org/popoyan01/backendlacarreta.git 
$ cd Backend_La_Carreta
```

### **2️⃣ Instalar dependencias**

```sh
$ pnpm install
```

### **3️⃣ Configurar variables de entorno**

Copia el archivo `.env.template` y renómbralo a `.env`. Luego, completa las siguientes variables:

```env
PORT=3000
DATABASE_URL="postgresql://adminDB:123456789@localhost:5432/DB_backend"
JWT_SECRET="PopoyanSemillaQueFlorece2024"
ACCESS_TOKEN_EXPIRES_IN=15
REFRESH_TOKEN_EXPIRES_IN=59
MAILER_USER=notificaciones@popoyan.com.gt
MAILER_SECRET_KEY=I5yV0EC%4B;o
```

### **4️⃣ Ejecutar el servidor en modo desarrollo**

```sh
$ pnpm dev

```

4.5 Poblar datos iniciales (seeders)

````
$ pnpm seed
````

Servidor disponible en: **http://localhost:3000**

### **5️⃣ Generar la base de datos con Prisma**

```sh
$ pnpm exec prisma migrate dev --name init
```

## 📜 **Scripts Disponibles**


| Comando         | Descripción                           |
| --------------- | -------------------------------------- |
| `pnpm dev`      | Inicia el servidor en modo desarrollo  |
| `pnpm start`    | Inicia el servidor en modo producción |
| `pnpm build`    | Compila el código TypeScript          |
| `pnpm clean`    | Elimina archivos compilados            |

## 📡 **Despliegue con Docker**

### **1️⃣ Crear y levantar los contenedores**

```sh
$ docker-compose up -d
```

### **2️⃣ Acceder al contenedor del backend**

```sh
$ docker exec -it backend_lacarreta bash
```

### **3️⃣ Detener los contenedores**

```sh
$ docker-compose down
```

## 🔒 **Seguridad y Autenticación**

El backend utiliza **JWT (Json Web Tokens)** para gestionar la autenticación de usuarios.

**Ejemplo de solicitud de inicio de sesión:**

```sh
POST /api/auth/login
Content-Type: application/json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Respuesta esperada:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1...",
  "refreshToken": "eyJhbGciOiJIUzI1..."
}
```

Para acceder a rutas protegidas, incluye el token en los headers:

```sh
Authorization: Bearer <ACCESS_TOKEN>
```

## 🛠️ **Mejoras y Mantenimiento**

- [ ]  Implementar WebSockets para actualización en tiempo real
- [ ]  Optimizar consultas con Prisma
- [ ]  Agregar pruebas unitarias con Jest
- [ ]  Mejorar logs con Winston

📌 **Desarrollador:** *Ing. Felix Calel*
📩 **Correo:** *desarrollo1@popoyan.com.gt*
📂 **Repositorio:** *http://10.111.102.10:3000/desa05/Backend_La_Carreta*

> 🚀 **Este README proporciona una guía completa para cualquier desarrollador que desee trabajar con el backend de "La Carreta".**

Si tienes dudas o sugerencias, no dudes en contribuir al proyecto. ¡Feliz codificación! 🎯
