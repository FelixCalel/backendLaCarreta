# Aplicación Node.js con Arquitectura Limpia y Patrones de Adaptadores

## Descripción
Esta aplicación está desarrollada en Node.js, siguiendo los principios de la Arquitectura Limpia y utilizando patrones de adaptadores. Está diseñada para comunicarse con un ambiente de SAP a través de SOAP, lo cual requiere la instalación y configuración adecuada para su correcto funcionamiento.

## Requisitos Previos
Para que la aplicación funcione correctamente, es necesario validar que el soporte para SOAP esté instalado en el entorno donde se ejecutará la aplicación. Esto es crucial para la comunicación con el ambiente de SAP.

## Configuración
Dentro del proyecto, se proporciona una plantilla de archivo de configuración `.env` llamada `.env.plantilla`. Este archivo contiene parámetros esenciales para acceder al ambiente de pruebas de SAP consumiendo servicios SOAP.

Para configurar la aplicación:
1. Renombra `.env.plantilla` a `.env`.
2. Edita el archivo `.env` y ajusta los parámetros según tu entorno de pruebas de SAP.

## Primeros Pasos
Para comenzar a utilizar el proyecto, sigue estos pasos en la consola o terminal:

1. **Instalar Dependencias**
   Para instalar todas las dependencias necesarias del proyecto, ejecuta:
   ```bash
   npm i -Y  
   npm run dev 
