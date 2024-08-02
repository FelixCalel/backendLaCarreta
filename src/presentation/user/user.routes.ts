import { Router } from 'express';
import { UserDatasourceImpl, UserRepositoryImpl } from '../../../infrastructure';
import { UserController } from './users.controllers';

import { userRoute } from '../../../ts'


class UserRouter {

    static get routes(): Router{

        const router = Router()

        const datasource = new UserDatasourceImpl()
        const userRepository = new UserRepositoryImpl(datasource)

        const controler = new UserController(userRepository)        

        router.put( userRoute.updateUser, [
            // AuthMiddleware.validateJwt
            ], controler.updateById )
        router.patch( userRoute.updateEmail, [
            // AuthMiddleware.validateJwt
            ], controler.updateEmailById)
        router.patch( userRoute.updateUserName, [
            // AuthMiddleware.validateJwt
            ], controler.updateUserById)
            
            //! -TRABAJO EN CURSO...
            // router.get('/todos', AuthMiddleware.validateJwt, controler.getAll);

        router.get( userRoute.allActives, [
                // AuthMiddleware.validateJwt
            ], controler.getAllActives)

        router.get( userRoute.getUser, [
                // AuthMiddleware.validateJwt //TODO Remove the JWT dude the handle origin 
            ], controler.findById)

        router.get( userRoute.getUserFullInfo, [
            // AuthMiddleware.validateJwt //TODO Remove the JWT dude the handle origin 
            ], controler.findByIdFullInfo)

        router.delete( userRoute.delete, [
            // AuthMiddleware.validateJwt
      ], controler.deleteUser)

        return router

    }

}

export default UserRouter