import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { prisma } from "../../data/postgres";
import { CustomError } from "../../domain/errors/custom.error";
import { bcrypAdapter } from "../../config/bcrypt.adapter";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";


export class AuthExternoService {

    constructor(
       
    ){}

    public async registroUsuario(registroUsuarioDto: RegistroUsuarioDto) {
        registroUsuarioDto.estado = false
        registroUsuarioDto.correo_validado = false
        registroUsuarioDto.created_at = new Date()
        registroUsuarioDto.update_at = new Date()
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioDto.correo_electronico}})
        if(existUsuario) throw CustomError.badRequest('El correo ya existe')

        try {

            // Encriptar la contraseña 
            registroUsuarioDto.password = bcrypAdapter.hash(registroUsuarioDto.password)
            console.log(registroUsuarioDto);
            // JWT <---- para mantener la autenticacion del usuario

            // registroUsuarioDto.estado = true;
            const usuario = await prisma.usuario.create({
                data: registroUsuarioDto as any,
            })

            const { password, ...rest } = usuario

            return {USER: rest,
                    token: "ABC" };
            
        } catch (error) {
            console.log(error)
            throw  CustomError.internalServer(`${error}`)
        }

     
    } 

    public async login(loginUsuarioDto: LoginUsuarioDto){
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: loginUsuarioDto.correo_electronico}})
        if(!existUsuario) throw CustomError.badRequest('El correo no esta registrado en el sisetma.')
              
            const validaClave = bcrypAdapter.compare(loginUsuarioDto.password, existUsuario.password)
            if( !validaClave )  throw  CustomError.badRequest('La contraseña no conicide.')
            
            const { password, ...usuarioDatos } = existUsuario
            return {
                usuario: usuarioDatos,
                token: 'ABC'
            };
         
       

        return 'login usuario'
    }
}