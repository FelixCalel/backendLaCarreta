import { CreateCiudadDto } from './create-ciudad';

describe('CreateCiudadDto', () => {

    test('should create a valid CreateCiudadDto instance', () => {
        const input = {
            paisId: 1,
            nombre: 'Bogotá',
            estaActivo: true,
        };

        const [error, createCiudadDto] = CreateCiudadDto.create(input);

        expect(error).toBeUndefined();
        expect(createCiudadDto).toBeInstanceOf(CreateCiudadDto);
        expect(createCiudadDto).toMatchObject({
            paisId: 1,
            nombre: 'Bogotá',
            estaActivo: true,
            creadoEl: expect.any(Date),
            actualizadoEl: expect.any(Date),
        });
    });

    test('should return error if name is missing', () => {
        const input = {
            paisId: 1,
            estaActivo: true,
        };
        const [error, createCiudadDto] = CreateCiudadDto.create(input);
        expect(createCiudadDto).toBeUndefined();
        expect(error).toContain('El nombre es obligatorio');
    });

    test('should return object implementation with toPlainObject', () => {
        const input = {
            paisId: 1,
            nombre: 'Bogotá',
            estaActivo: true,
        };
        const [, createCiudadDto] = CreateCiudadDto.create(input);
        const plainObject = createCiudadDto!.toPlainObject();
        expect(plainObject).toEqual({
            paisId: 1,
            nombre: 'Bogotá',
            estaActivo: true,
            creadoEl: expect.any(Date),
            actualizadoEl: expect.any(Date),
        });
    });
});
