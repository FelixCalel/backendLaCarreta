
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
    MAILER_SERVICE_SECRET_KEY: get('MAILER_SECRET_KEY').required().asString(),
    WEBSERVICE_URL: get('WEBSERVICE_URL').required().asString(),
    FORNTEND_URL: get('FORNTEND_URL').required().asString(),
    CLIENT_ID_SP: get('CLIENT_ID_SP').required().asString(),
    CLIENT_SECRET_SP: get('CLIENT_SECRET_SP').required().asString(),
    CLIENT_ID_SP_PRO: get('CLIENT_ID_SP_PRO').required().asString(),
    CLIENT_SECRET_SP_PRO: get('CLIENT_SECRET_SP_PRO').required().asString(),
    TOKEN_URL_SP: get('TOKEN_URL_SP').required().asString()
}