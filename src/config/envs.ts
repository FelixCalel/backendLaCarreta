import 'dotenv/config';
import { get } from 'env-var';

export const envs = {
    
    PORT: get('PORT').required().asPortNumber(),
    HOST: get('HOST').required().asString(),
    PUBLIC_PATH: get('PUBLIC_PATH').default('public').asString(),
    JWT_SEED: get('JWT_SEED').required().asString(),
    WSDLURL: get('WSDLURL').required().asArray(),
    CLIENT_ID: get('CLIENT_ID').required().asString(),
    CLIENT_SECRET:get('CLIENT_SECRET').required().asString(),
    REDIRECT_URI:get('REDIRECT_URI').required().asString(),
    TOKEN_URL:get('TOKEN_URL').required().asString(),
    MAILER_SERVICE: get('MAILER_SERVICE').required().asString(),
    MAILER_EMAIL: get('MAILER_EMAIL').required().asString(),
    MAILER_SECRET_KEY: get('MAILER_SECRET_KEY').required().asString(),
    WEBSERVICE_URL: get('WEBSERVICE_URL').required().asString(),
    FRONTEND_URL: get('FRONTEND_URL').required().asString(),
    CLIENT_ID_SP: get('CLIENT_ID_SP').required().asString(),
    CLIENT_SECRET_SP: get('CLIENT_SECRET_SP').required().asString(),
    CLIENT_ID_SP_PRO: get('CLIENT_ID_SP_PRO').required().asString(),
    CLIENT_SECRET_SP_PRO: get('CLIENT_SECRET_SP_PRO').required().asString(),
    TOKEN_URL_SP: get('TOKEN_URL_SP').required().asString(),
    SERVER_NAME: get('SERVER_NAME').required().asString(),
    API_VERSION: get('API_VERSION').required().asString(),
    ACCESS_TOKEN_PRIVATE_KEY: get('ACCESS_TOKEN_PRIVATE_KEY').required().asString(),
    ACCESS_TOKEN_PUBLIC_KEY: get('ACCESS_TOKEN_PUBLIC_KEY').required().asString(),
    REFRESH_TOKEN_PRIVATE_KEY: get('REFRESH_TOKEN_PRIVATE_KEY').required().asString(),
    REFRESH_TOKEN_PUBLIC_KEY: get('REFRESH_TOKEN_PUBLIC_KEY').required().asString(),
    ACCESS_TOKEN_EXPIRES_IN: get('ACCESS_TOKEN_EXPIRES_IN').required().asInt(),
    REFRESH_TOKEN_EXPIRES_IN: get('REFRESH_TOKEN_EXPIRES_IN').required().asInt(),
    MAILER_USER: get('MAILER_USER').required().asEmailString(),
    SEND_EMAIL: get('SEND_EMAIL').required().asBool(),
    MAILER_HOST: get('MAILER_HOST').required().asString(),
    MAILER_PORT: get('MAILER_PORT').required().asInt(),
    MAILER_SERVICE_SECRET_KEY: get('MAILER_SERVICE_SECRET_KEY').required().asString(),
    
    // Variables de Firebase
    FIREBASE_PROJECT_ID: get('FIREBASE_PROJECT_ID').required().asString(),
    FIREBASE_PRIVATE_KEY_ID: get('FIREBASE_PRIVATE_KEY_ID').required().asString(),
    FIREBASE_PRIVATE_KEY: get('FIREBASE_PRIVATE_KEY').required().asString().replace(/\\n/g, '\n'), // Reemplazar \n
    FIREBASE_CLIENT_EMAIL: get('FIREBASE_CLIENT_EMAIL').required().asString(),
    FIREBASE_CLIENT_ID: get('FIREBASE_CLIENT_ID').required().asString(),
    FIREBASE_AUTH_URI: get('FIREBASE_AUTH_URI').required().asString(),
    FIREBASE_TOKEN_URI: get('FIREBASE_TOKEN_URI').required().asString(),
    FIREBASE_AUTH_PROVIDER_CERT_URL: get('FIREBASE_AUTH_PROVIDER_CERT_URL').required().asString(),
    FIREBASE_CLIENT_CERT_URL: get('FIREBASE_CLIENT_CERT_URL').required().asString(),
    FIREBASE_API_KEY: get('FIREBASE_API_KEY').required().asString(),
    // Configuración del SMTP
    SMTP_HOST: get('SMTP_HOST').required().asString(),
    SMTP_PORT: get('SMTP_PORT').required().asPortNumber(),
    SMTP_USER: get('SMTP_USER').required().asString(),
    SMTP_PASS: get('SMTP_PASS').required().asString(),
    SMTP_SECURE: get('SMTP_SECURE').default('false').asBool(),
    SMTP_MAIL: get('SMTP_MAIL').required().asEmailString(),
    // Configuracion HTTPS
    USE_HTTPS: get('USE_HTTPS').required().asBool(),
};
