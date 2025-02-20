import { Request, Response } from 'express';
import { acquireToken, getAuthUrl } from '../services/auth';
import { getGraphClient } from '../services/graphClient';
import axios from 'axios';
import qs from 'qs'; 

export class AuthMicrosfot365Controller {

    constructor(){

    }

    public signin = async ( req: Request, res: Response) => {
        try {
            const url = await getAuthUrl();
             console.log(`la url devuelta es: ${url}`);
              
            res.json({
                sucess: true,
                message: 'Autenticacion exitosa',
                redirectUrl: '/'
            }).status(200)
        } catch (error) {
            console.error(error);
            res.status(500).send('Error al obtener la URL de autenticación');
        }

    }

    public callback = async (req: Request, res: Response) => {
   
            const codigo = req.query.code;
            // Configura tus propios valores aquí
            const client_id = 'ddef66c2-7b7f-4a22-89a8-80868e316d4f';
            const client_secret = 'JEp8Q~5obtYeAJd2KUByIhIb5TZBDwadh0L66cCI';
            const code = codigo;
            const redirect_uri = 'http://localhost:3033/login';
            const token_url = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

            
            const params = {
                client_id,
                client_secret,
                code,
                redirect_uri,
                grant_type: 'authorization_code',
              };
            
              try {
                const response = await axios.post(token_url, qs.stringify(params), {
                  headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                  },
                });
            
               
                const client = getGraphClient(response.data.access_token); 
                       const user = await client.api('/me').get();
                if (user)
                {
                    res.redirect('/')
                }
                else {
                    res.json({error: "error en obtener al usuario"}).status(500);
                }
                
           
              } catch (error) {
                console.error('Error al solicitar el token de acceso:', error);
               res.redirect('/')
              }
         
}

public logout = async (req: Request, res: Response) => {
  
        res.redirect('/')

}

}



