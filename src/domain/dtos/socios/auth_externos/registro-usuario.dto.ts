import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class RegistroUsuarioDto {
    constructor(

        public readonly id: number,
        public readonly username: string,
        public readonly nombres: string,
        public readonly apellidos: string,
        public readonly nit: string,
        public readonly nombre_empresa: string,
        public readonly telefono: string,
        public readonly celular: string,
        public readonly correo_electronico: string,
        public password: string,
        public estado: boolean,
        public created_at: Date = new Date(),  // Asignar la fecha y hora actual automáticamente
        public update_at: Date = new Date(),   // Asignar la fecha y hora actual automáticamente
        public created_by: number,
        public update_by: number,
        public correo_validado: boolean,
        public rollId: number,
        public parentId: number,
        public firebase_uid: string | null

    ) {}

    static crear(object: { [key: string]: any }): [string?, RegistroUsuarioDto?] {
        const {
            id, username, nombres, apellidos, nit, nombre_empresa, telefono, celular,
            correo_electronico, password, estado, createdById,
            updatedById, correo_validado, roleId, parentId, firebase_uid
        } = object;

        if (!username) return ['Debe ser obligatorio el nombre de usuario'];
        if (!nombres) return ['Debe ser obligatorio el primer nombre'];
        if (!apellidos) return ['Debe ser obligatorio los apellidos'];
        if (!nit) return ['Debe ser obligatorio el NIT de la empresa'];
        if (!nombre_empresa) return ['Debe ser obligatorio el nombre de la empresa'];
        if (!correo_electronico) return ['Debe ser obligatorio el correo electrónico'];
        if (!regularExps.email.test(correo_electronico)) return ['El correo electrónico no es correcto'];
        if (!password) return ['Debe ser obligatorio la contraseña'];
        if (password.length < 6) return ['La contraseña debe ser mayor a 6 caracteres'];
        if (!telefono) return ['Debe ser obligatorio un teléfono'];

        return [undefined, new RegistroUsuarioDto(
            id, username, nombres, apellidos, nit, nombre_empresa, telefono, celular,
            correo_electronico, password, estado, new Date(), new Date(), createdById,
            updatedById, correo_validado, roleId, parentId, firebase_uid
        )];
    }
}
