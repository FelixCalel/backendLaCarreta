import { CreatePermissionDto,
         UpdatePermissionDto,
         DeletePermissionDto,
         FindPermissionDto, 
         PaginationDto } from "../../dto";

import { PermissionEntity } from '../../entities'


export abstract class PermissionRepository{

    abstract createPermission(createPermissionDto: CreatePermissionDto): Promise<PermissionEntity>

    abstract updateByIdPermission( updatePermissionDto: UpdatePermissionDto): Promise<PermissionEntity>

    abstract deleteByIdPermission( deletePermissionDto: DeletePermissionDto): Promise<PermissionEntity>

    abstract findByIdPermission( findPermissionDto: FindPermissionDto ): Promise<PermissionEntity>

    abstract getAllActivesPermissions( paginationDto: PaginationDto ): Promise<PaginationDto>

    abstract getAllActivesWithRoles():Promise<PermissionEntity[]>

    abstract getAllPermissions(): Promise<PermissionEntity[]>
    
}