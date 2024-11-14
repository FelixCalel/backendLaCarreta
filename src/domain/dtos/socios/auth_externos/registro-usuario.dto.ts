export class RegistroUsuarioDto {
    constructor(
        public id: number,
        public nombre: string,
        public apellido: string,
        public correo: string,
        public contrasena: string,
        public telefono: number,
        public estaActivo: boolean = true,
        public creadoEl: Date = new Date(),
        public actualizadoEl: Date = new Date(),  
        public correoValidado: boolean = false,
        public firebase_uid: string,
        public paisId: number, // Asegúrate de que paisId sea un número
        public roleId: number,
    ) {}

    static crear(object: { [key: string]: any }): [string?, RegistroUsuarioDto?] {
        const {
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            telefono,
            estaActivo = true,
            correoValidado = false,
            firebase_uid,
            paisId, // Verifica que paisId se está recibiendo
            creadoEl = new Date(), 
            actualizadoEl = new Date(),
            roleId  
        } = object;

        // Verifica si paisId está presente y es válido
        if (!paisId || isNaN(paisId)) {
            return ['El campo paisId es requerido y debe ser un número válido.'];
        }

        return [undefined, new RegistroUsuarioDto(
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            telefono,
            estaActivo,
            creadoEl,  
            actualizadoEl,  
            correoValidado,
            firebase_uid,
            paisId,
            roleId,
        )];
    }
}
