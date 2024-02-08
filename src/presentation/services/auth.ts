// auth.ts
import { PublicClientApplication } from "@azure/msal-node";
import msalConfig from "../../config/auth/MSAL/msalConfig";
import { challenge } from "../../config/base64";
import { response } from "express";

const pca = new PublicClientApplication(msalConfig);

const codeChallenge =  challenge

// Función para obtener el URL de inicio de sesión
export const getAuthUrl = async (): Promise<string> => {
    const authUrlParameters = {
        scopes: ["user.read", "openid", "profile", "offline_access"],
        redirectUri: "http://localhost:3000/login",
        code_challenge: codeChallenge,        
        clientSecret: "JEp8Q~5obtYeAJd2KUByIhIb5TZBDwadh0L66cCI",
        clientId: "ddef66c2-7b7f-4a22-89a8-80868e316d4f",
        
  
        
        
    };

    const urlAutorize = await pca.getAuthCodeUrl(authUrlParameters);
     console.log(`Obtiene el codigo: ${urlAutorize}`)
    return urlAutorize;
};

// Función para adquirir el token de acceso
// Función para adquirir el token de acceso
export const acquireToken = async (code: string): Promise<string> => {7
  

    try {
        let token= "";
        console.log ("-------- funcion acquireToken")
        console.log(code)
        const tokenRequest = {
            code:code,
            scopes: ["user.read", "openid", "profile"], // Asegúrate de incluir openid y offline_access para obtener un refresh token
            redirectUri: "http://localhost:3000/login",
            client_secret: "JEp8Q~5obtYeAJd2KUByIhIb5TZBDwadh0L66cCI",
            client_id: "ddef66c2-7b7f-4a22-89a8-80868e316d4f"
      };
         
         await pca.acquireTokenByCode(tokenRequest).then((result) =>{
            console.log("------- resultado");
            console.log(result);
            token =  result.accessToken;
        });
      
    } catch (error) {
        console.error(error);
        throw new Error("Error al adquirir el token de acceso");
    }
    return " ";

};


