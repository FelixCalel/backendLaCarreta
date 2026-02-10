import { CreateCiudadCase } from './create-ciudad';
import { UpdateCiudadCase } from './update-ciudad';
import { GetAllCiudadCase } from './get-ciudad';
import { DeleteCiudadCase } from './delete-ciudad';
import { UpdateEstadoCiudadCase } from './state-ciudad';
import { CiudadRepository } from '../../repositories/ciudad.repository';
import { CreateCiudadDto } from '../../dtos/ciudad/create-ciudad';
import { UpdateCiudadDto } from '../../dtos/ciudad/update.ciudad';
import { Ciudad } from '../../entities/ciudad.entity';

describe('Ciudad Use Cases', () => {

    const mockRepository = {
        create: jest.fn(),
        getAll: jest.fn(),
        updatedById: jest.fn(),
        getById: jest.fn(),
        delete: jest.fn(),
    } as unknown as jest.Mocked<CiudadRepository>;

    const mockDate = new Date();
    const mockCiudadProps = {
        id: 1,
        paisId: 1,
        nombre: 'Cali',
        estaActivo: true,
        creadoEl: mockDate,
        actualizadoEl: mockDate
    };
    const mockCiudad = new Ciudad(mockCiudadProps);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should match CreateCiudadCase', async () => {
        const createCiudadCase = new CreateCiudadCase(mockRepository);
        const [error, dto] = CreateCiudadDto.create({ nombre: 'Cali', paisId: 1, estaActivo: true });
        if (error) throw new Error(`DTO Error: ${error}`);

        mockRepository.create.mockResolvedValue(mockCiudad);

        const result = await createCiudadCase.execute(dto!);

        expect(result).toEqual(mockCiudad);
        expect(mockRepository.create).toHaveBeenCalledWith(dto);
    });

    test('should match UpdateCiudadCase', async () => {
        const updateCiudadCase = new UpdateCiudadCase(mockRepository);
        const [error, dto] = UpdateCiudadDto.create({ id: 1, nombre: 'Cali Updated' });
        if (error) throw new Error(`DTO Error: ${error}`);

        const updatedCiudad = new Ciudad({ ...mockCiudadProps, nombre: 'Cali Updated' });

        mockRepository.updatedById.mockResolvedValue(updatedCiudad);

        const result = await updateCiudadCase.execute(dto!);

        expect(result).toEqual(updatedCiudad);
        expect(mockRepository.updatedById).toHaveBeenCalledWith(dto);
    });

    test('should match GetAllCiudadCase', async () => {
        const getAllCiudadCase = new GetAllCiudadCase(mockRepository);
        const mockCiudades = [mockCiudad];

        mockRepository.getAll.mockResolvedValue(mockCiudades);

        const result = await getAllCiudadCase.execute();

        expect(result).toEqual(mockCiudades);
        expect(mockRepository.getAll).toHaveBeenCalled();
    });

    test('should match DeleteCiudadCase', async () => {
        const deleteCiudadCase = new DeleteCiudadCase(mockRepository);
        mockRepository.delete.mockResolvedValue(undefined);

        await deleteCiudadCase.execute(1);

        expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });

    test('should match UpdateEstadoCiudadCase', async () => {
        const updateEstadoCiudadCase = new UpdateEstadoCiudadCase(mockRepository);
        const [error, dto] = UpdateCiudadDto.create({ id: 1, estaActivo: false });
        if (error) throw new Error(`DTO Error: ${error}`);

        const inactiveCiudad = new Ciudad({ ...mockCiudadProps, estaActivo: false });
        mockRepository.updatedById.mockResolvedValue(inactiveCiudad);

        const result = await updateEstadoCiudadCase.execute(dto!);

        expect(result).toEqual(inactiveCiudad);
        expect(mockRepository.updatedById).toHaveBeenCalledWith(dto);
    });
});
