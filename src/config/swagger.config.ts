
import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'La Carreta API (REST)',
      version: '1.0.0',
      description: 'Documentación para la API RESTful de La Carreta',
    },
    servers: [
      {
        url: 'http://localhost:3000', // Ajusta esto si tu URL base es diferente
        description: 'Servidor de Desarrollo',
      },
    ],
    // Opcional: si quieres añadir seguridad (ej. JWT) a nivel global
    // components: {
    //   securitySchemes: {
    //     bearerAuth: {
    //       type: 'http',
    //       scheme: 'bearer',
    //       bearerFormat: 'JWT',
    //     },
    //   },
    // },
    // security: [
    //   {
    //     bearerAuth: [],
    //   },
    // ],
  },
  // La clave está aquí: le decimos a swagger-jsdoc que busque en todos los archivos .ts
  // dentro de la carpeta 'presentation'
  apis: ['./src/presentation/**/*.swagger.yaml'],
};

export const swaggerSpec = swaggerJSDoc(options);
