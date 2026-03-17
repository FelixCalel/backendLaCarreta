export class RegistroUsuarioDto {
    constructor(
        public id: number | undefined,
        public nombre: string,
        public apellido: string,
        public correo: string | null,
        public contrasena: string,
        public telefono: string | null,
        public estaActivo: boolean = true,
        public creadoEl: Date = new Date(),
        public actualizadoEl: Date = new Date(),
        public correoValidado: boolean = false,
        public firebase_uid: string | undefined,
        public paisId: number,
        public roleId: number | undefined,
        public verificationMethod?: 'email' | 'sms',
    ) { }

    static crear(o: { [k: string]: any }): [string?, RegistroUsuarioDto?] {
        const {
            id,
            nombre,
            apellido,
            correo = null,
            contrasena,
            telefono = null,
            estaActivo = true,
            correoValidado = false,
            firebase_uid,
            paisId,
            roleId,
            verificationMethod,
        } = o;

        if (!paisId || isNaN(paisId)) {
            return ["El campo paisId es requerido y debe ser numérico."];
        }
        if (!correo && !telefono) {
            return ["Debe proporcionar correo o teléfono."];
        }
        return [
            undefined,
            new RegistroUsuarioDto(
                id,
                nombre,
                apellido,
                correo,
                contrasena,
                telefono,
                estaActivo,
                new Date(),
                new Date(),
                correoValidado,
                firebase_uid,
                Number(paisId),
                roleId,
                verificationMethod,
            ),
        ];
    }
}
