// import { UserEntity } from '../../../domain/entities'

// import { FindUserDto,
//         PaginationDto,
//         DeleteUserDto,
//         UpdateUserDto,
//         UpdateUserNameDto,
//         UpdateUserEmailDto } from '../../../domain/dto'

// export abstract class UserRepository{

//     abstract findById( findUserDto:FindUserDto ): Promise<UserEntity | undefined>

//     abstract getFullInfoById( findUserDto:FindUserDto ): Promise<UserEntity | undefined>

//     abstract deleteById( deleteUserDto: DeleteUserDto ): Promise<UserEntity>

//     abstract updateById( updateUserDto: UpdateUserDto ): Promise<UserEntity>
    
//     abstract updateEmail( updateUserEmailDto: UpdateUserEmailDto ): Promise<UserEntity>

//     abstract updateUserName( updateUserNameDto: UpdateUserNameDto): Promise<UserEntity>

//     abstract getAllActives( paginationDto:PaginationDto): Promise<UserEntity[]>

//     abstract getAll(): Promise<UserEntity[]>

// }