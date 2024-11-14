// graphClient.ts
import { Client } from "@microsoft/microsoft-graph-client";
import "isomorphic-fetch";

export const getGraphClient = (accessToken: string): Client => {
    return Client.init({
        authProvider: (done) => {
            done(null, accessToken); // Llama a done(null, token) con el token de acceso
        },
    });
};
