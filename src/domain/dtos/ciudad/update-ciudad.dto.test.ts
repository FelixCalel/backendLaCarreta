import { UpdateCiudadDto } from './update.ciudad';

describe('UpdateCiudadDto', () => {

    test('should create a valid UpdateCiudadDto instance with all properties', () => {
        const input = {
            id: 1,
            nombre: 'Medellín',
            estaActivo: true,
            paisId: 2,
        };

        const [error, updateCiudadDto] = UpdateCiudadDto.create(input);

        expect(error).toBeNull();
        expect(updateCiudadDto).toBeInstanceOf(UpdateCiudadDto);
        expect(updateCiudadDto).toMatchObject({
            id: 1,
            nombre: 'Medellín',
            estaActivo: true,
            paisId: 2,
            actualizadoEl: expect.any(Date),
        });
    });

    test('should return error if id is missing', () => {
        const input = {
            nombre: 'Medellín',
        };
        const [error, updateCiudadDto] = UpdateCiudadDto.create(input);
        expect(updateCiudadDto).toBeNull();
        expect(error).toBe('ID es requerido');
    });

    test('should return error if paisId is not a number', () => {
        const input = {
            id: 1,
            paisId: 'invalid-id',
        };

        const [error, updateCiudadDto] = UpdateCiudadDto.create(input);

        expect(updateCiudadDto).toBeNull();
        expect(error).toBe('paisId debe ser un número válido');
    });

    test('should allow update with only id (other fields optional)', () => {
        const input = {
            id: 1,
        };
        const [error, updateCiudadDto] = UpdateCiudadDto.create(input);
        expect(error).toBeNull();
        expect(updateCiudadDto).toBeInstanceOf(UpdateCiudadDto);
        expect(updateCiudadDto?.id).toBe(1);
    });
});
