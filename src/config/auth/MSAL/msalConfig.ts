

// msalConfig.ts
import { Configuration,LogLevel } from "@azure/msal-node";

const msalConfig = {
    auth: {
        clientId: "ddef66c2-7b7f-4a22-89a8-80868e316d4f",
        authority: "https://login.microsoftonline.com/common",
        clientSecret: "JEp8Q~5obtYeAJd2KUByIhIb5TZBDwadh0L66cCI",
      //  redirectUrl: 'http://localhost:3000/login'
     
        
        
    },
     system: {    
               loggerOptions: {   
                    loggerCallback(loglevel: any, message: any, containsPii: any) {        
                    console.log(message);       },      
                    piiLoggingEnabled
                    : false,      
                    logLevel
                    : LogLevel.Info     }   }
                    };

export default msalConfig;
