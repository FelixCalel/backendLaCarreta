// import { CreateRoleDto,
//          UpdateRoleDto,
//          FindRoleDto,
//          DeleteRoleDto,
//          PaginationDto} from "../../dto";
// import { RoleEntity, UserEntity } from "../../../domain/entities";


// export abstract class RoleRepository{

//     abstract create( createRoleDto: CreateRoleDto ): Promise<RoleEntity>

//     abstract updateById( updateRoleDto: UpdateRoleDto): Promise<RoleEntity>

//     abstract deleteById( deleteRoleDto:DeleteRoleDto ): Promise<RoleEntity>

//     abstract findById( findRoleDto: FindRoleDto): Promise<RoleEntity | undefined>

//     abstract getAllActives(paginationDto: PaginationDto): Promise<RoleEntity []>

//     abstract getAllActivesWithPermision(): Promise<RoleEntity[]>

//     abstract getAll(): Promise<RoleEntity []>
// }