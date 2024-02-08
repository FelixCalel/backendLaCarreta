import { Router } from "express";
import { AuthMicrosfot365Controller } from "./controller";




export class AuthMicrosfot365Routes {


static get routes() : Router{

    const route =  Router();
    const authMicrosoft365Controller = new AuthMicrosfot365Controller();


    route.get('/signin', authMicrosoft365Controller.signin);
  
    route.get('/', authMicrosoft365Controller.callback);
    route.get('/logout', authMicrosoft365Controller.logout);

    return route;
}



}