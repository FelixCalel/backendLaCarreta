import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { EmailService } from "../services/email.services";
import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { BuscarUsuariosDto } from "../../domain/dtos/socios/auth_externos/buscar-usuario.dto";
import { RegistrationService } from "./auth/registration.service";
import { LoginService } from "./auth/login.service";
import { PasswordService } from "./auth/password.service";
import { AdminService } from "./auth/admin.service";

export class AuthExternoService {
  private registrationService: RegistrationService;
  private loginService: LoginService;
  private passwordService: PasswordService;
  private adminService: AdminService;

  constructor(
    readonly emailServices: EmailService,
    readonly usuarioRepository: UsuarioRepositoryImpl
  ) {
    this.registrationService = new RegistrationService(emailServices);
    this.loginService = new LoginService();
    this.passwordService = new PasswordService(emailServices);
    this.adminService = new AdminService(usuarioRepository);
  }

  public registroUsuario(dto: RegistroUsuarioDto, frontendUrl?: string, metadata?: { ip?: string, userAgent?: string }) {
    return this.registrationService.registroUsuario(dto, frontendUrl, metadata);
  }

  public verifyUserPhone(telefono: string, code: string) {
    return this.loginService.verifyUserPhone(telefono, code);
  }

  public login(loginUsuarioDto: LoginUsuarioDto, metadata?: { ip?: string, userAgent?: string }) {
    return this.loginService.login(loginUsuarioDto, metadata);
  }

  public verifyLogin2FA(userId: number, code: string) {
    return this.loginService.verifyLogin2FA(userId, code);
  }

  public validateEmail(token: string) {
    return this.loginService.validateEmail(token);
  }

  public sincronizarVerificacion(email: string) {
    return this.loginService.sincronizarVerificacion(email);
  }

  public exchangeFirebaseToken(token: string) {
    return this.loginService.exchangeFirebaseToken(token);
  }

  public cambio_clave_email(data: { correo: string }) {
    return this.passwordService.cambio_clave_email(data);
  }

  public verificarCambioContrasena(email: string) {
    return this.passwordService.verificarCambioContrasena(email);
  }

  public sincronizarContrasena(correo: string) {
    return this.passwordService.sincronizarContrasena(correo);
  }

  public cambio_clave(dto: RecuperarClaveDto) {
    return this.passwordService.cambio_clave(dto);
  }

  public recuperarClaveSMS(telefono: string, metadata?: { ip?: string, userAgent?: string }) {
    return this.passwordService.recuperarClaveSMS(telefono, metadata);
  }

  public verificarCodigoRecuperacionSMS(telefono: string, code: string) {
    return this.passwordService.verificarCodigoRecuperacionSMS(telefono, code);
  }

  public cambiarClaveToken(token: string, nuevaClave: string) {
    return this.passwordService.cambiarClaveToken(token, nuevaClave);
  }

  public lista_usuarios(dto: BuscarUsuariosDto) {
    return this.adminService.lista_usuarios(dto);
  }

  public actualizarEstadoUsuario(id: number, estaActivo: boolean) {
    return this.adminService.actualizarEstadoUsuario(id, estaActivo);
  }

  public actualizarRolDeUsuario(userId: number, rolId: number) {
    return this.adminService.actualizarRolDeUsuario(userId, rolId);
  }

  public asignarRutasAUsuario(userId: number, rutaId: number[]) {
    return this.adminService.asignarRutasAUsuario(userId, rutaId);
  }

  public desasignarRutasDeUsuario(userId: number, rutaId: number[]) {
    return this.adminService.desasignarRutasDeUsuario(userId, rutaId);
  }

  public obtenerDatosPorCorreo(email: string) {
    return this.adminService.obtenerDatosPorCorreo(email);
  }

  public actualizarUsuario(id: number, data: any) {
    return this.adminService.actualizarUsuario(id, data);
  }

  public obtenerUsuarioPorId(id: number) {
    return this.adminService.obtenerUsuarioPorId(id);
  }
}
