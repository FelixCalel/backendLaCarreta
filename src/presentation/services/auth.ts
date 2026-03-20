// auth.ts
import {
    AuthenticationResult,
    AuthorizationCodeRequest,
    AuthorizationUrlRequest,
    PublicClientApplication,
} from "@azure/msal-node";
import msalConfig from "../../config/auth/MSAL/msalConfig";
import { challenge } from "../../config/base64";

const pca = new PublicClientApplication(msalConfig);

const codeChallenge = challenge;

// Función para obtener el URL de inicio de sesión
export const getAuthUrl = async (): Promise<string> => {
    const authUrlParameters: AuthorizationUrlRequest = {
        scopes: ["user.read", "openid", "profile", "offline_access"],
        redirectUri: "http://localhost:3033/login",
        codeChallenge,
        codeChallengeMethod: "S256",
    };

    const urlAutorize = await pca.getAuthCodeUrl(authUrlParameters);
    console.log(`Obtiene el codigo: ${urlAutorize}`);
    return urlAutorize;
};

// Función para adquirir el token de acceso
// Función para adquirir el token de acceso
export const acquireToken = async (code: string): Promise<string> => {
    try {
        console.log("-------- funcion acquireToken");
        console.log(code);

        const tokenRequest: AuthorizationCodeRequest = {
            code,
            scopes: ["user.read", "openid", "profile"],
            redirectUri: "http://localhost:3033/login",
        };

        const result: AuthenticationResult | null =
            await pca.acquireTokenByCode(tokenRequest);

        if (!result?.accessToken) {
            throw new Error("No se obtuvo accessToken desde Microsoft");
        }

        return result.accessToken;
    } catch (error) {
        console.error(error);
        throw new Error("Error al adquirir el token de acceso");
    }

};


