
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
}