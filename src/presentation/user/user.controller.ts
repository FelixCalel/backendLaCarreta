import { NextFunction, Request, Response } from 'express'
import { UserRepository } from '../../../domain/repositories'

import { 
        DeleteUserDto, 
        FindUserDto,
        PaginationDto,
        UpdateUserDto, 
        UpdateUserEmailDto, 
        UpdateUserNameDto 
} from '../../../domain/dto'

import {
    DeleteUserCase,
    GetAllUserActivesCase,
    GetAllUserCase,
    GetAllUserFullInfoCase,
    GetOneUserCase,
    UpdateUserCase,
    UpdateUserEmailCase,
    UpdateUserNameCase,
} from '../../../domain/use-cases'
import { CustomError } from '../../domain/errors/custom.error'
import { envs } from '../../config'



export class UserController {

    constructor(
        private readonly userRepository: UserRepository
    ){}

    private handleError = (error: unknown, res: Response) => {

        if( error instanceof CustomError ){
            return res.status(error.statusCode).json({error: error.message })
        }

        return res.status(500).json({ error: 'Error interno del servidor'})
    }

    public getAll = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        new GetAllUserCase( this.userRepository )
            .execute(  ) 
            .then( users => res.status(200).json(users))
            .catch( error => this.handleError(error, res))

    }

    public getAllActives = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const { page = 1, limit = 10 } = req.query; // send the page and limit from query
        let namePart = typeof req.query.namePart === 'string' ? req.query.namePart : '';


        const [error, paginationDto_] = PaginationDto.paginationPage( 
            +page, 
            +limit,
            0, 
            [], 
            `${envs.WEBSERVICE_URL}/${envs.SERVER_NAME}/${envs.API_VERSION}/orders`, 
            namePart
          );

       if (error) { 
            return this.handleError(error, res);
        }

        if (!paginationDto_) { 
            return this.handleError('Error al crear la paginacion', res); 
        }

        new GetAllUserActivesCase( this.userRepository )
            .execute(paginationDto_)
            .then( (data) => {  
                const response = { 
                page: paginationDto_?.page, 
                limit: paginationDto_?.limit, 
                total: paginationDto_?.total, 
                next: paginationDto_?.next, 
                prev: paginationDto_?.prev, 
                results: data, 
                };
                res.json(response);})
            .catch( error => this.handleError(error, res))

    }


    public findById = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const { id } = req.params

        const [ error, findUserDto] = FindUserDto.find({...req.body, id})

        if( error ) return res.status(400).json({error})
        
        new GetOneUserCase( this.userRepository )
            .execute( findUserDto! )
            .then( user => res.status(202).json( user ))
            .catch( error => this.handleError(error, res))


    }

    public findOneDisplay = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const { id } = req.params

        const [ error, findUserDto] = FindUserDto.find({...req.body, id})

        if( error ) return res.status(400).json({error})
        
        new GetOneUserCase( this.userRepository )
            .execute( findUserDto! )
            .then( user => res.status(202).json( user ))
            .catch( error => this.handleError(error, res))


    }

    public findByIdFullInfo = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const { id } = req.params

        const [ error, findUserDto] = FindUserDto.find({...req.body, id})

        if( error ) return res.status(400).json({error})
        
        new GetAllUserFullInfoCase( this.userRepository )
            .execute( findUserDto! )
            .then( user => res.status(202).json( user ))
            .catch( error => this.handleError(error, res))


    }
    
    public updateById = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const { id } = req.params

        const [ error, updateUserDto] = UpdateUserDto.update({...req.body, id})

        if( error ) return res.status(400).json({error})

        new UpdateUserCase( this.userRepository )
            .execute( updateUserDto! )
            .then( user => res.status(202).json(user))
            .catch( error => this.handleError(error, res))
 

    }

    public updateEmailById = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const id = req.params.id;

        const [ error, updateUserEmailDto] = UpdateUserEmailDto.update({...req.body, id})

        if( error ) return res.status(400).json({error})

        new UpdateUserEmailCase( this.userRepository )
            .execute( updateUserEmailDto! )
            .then( user => res.status(202).json(user))
            .catch( error => this.handleError(error, res))
 

    }

    public updateUserById = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const id = req.params.id;

        const [ error, updateUserNameDto] = UpdateUserNameDto.update({...req.body, id})

        if( error ) return res.status(400).json({error})

        new UpdateUserNameCase( this.userRepository )
            .execute( updateUserNameDto! )
            .then( user => res.status(202).json(user))
            .catch( error => this.handleError(error, res))
 

    }

    public deleteUser = async(
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const id = req.params.id

        const [error, deleteUserDto ] = DeleteUserDto.delete({id})

        if( error ) return res.status(400).json({error})

        new DeleteUserCase( this.userRepository )
            .execute( deleteUserDto! )
            .then( user => res.status(204).json(user))
            .catch( error => this.handleError(error, res))

    }


}