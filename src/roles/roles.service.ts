
import {
    Injectable,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';

@Injectable()
export class RolesService {
    constructor(private readonly prisma: PrismaService) { }

    // GET: Listar todos los roles
    async findAll() {
        return this.prisma.rol.findMany({
            orderBy: {
                id: 'asc',
            },
        });
    }

    // GET: Buscar un rol por ID
    async findOne(id: number) {
        const rol = await this.prisma.rol.findUnique({
            where: { id },
        });

        if (!rol) {
            throw new NotFoundException(
                `No se encontró el rol con ID ${id}`,
            );
        }

        return rol;
    }

    // POST: Crear un nuevo rol
    async create(createRolDto: CreateRolDto) {
        try {
            return await this.prisma.rol.create({
                data: createRolDto,
            });
        } catch (error) {
            if (this.isPrismaError(error, 'P2002')) {
                throw new ConflictException(
                    'Ya existe un rol con ese nombre',
                );
            }

            throw error;
        }
    }

    // PATCH: Actualizar un rol
    async update(id: number, updateRolDto: UpdateRolDto) {
        await this.findOne(id);

        try {
            return await this.prisma.rol.update({
                where: { id },
                data: updateRolDto,
            });
        } catch (error) {
            if (this.isPrismaError(error, 'P2002')) {
                throw new ConflictException(
                    'Ya existe otro rol con ese nombre',
                );
            }

            throw error;
        }
    }

    // DELETE: Eliminar un rol
    async remove(id: number) {
        await this.findOne(id);

        try {
            return await this.prisma.rol.delete({
                where: { id },
            });
        } catch (error) {
            if (this.isPrismaError(error, 'P2003')) {
                throw new ConflictException(
                    'No se puede eliminar este rol porque tiene usuarios asociados',
                );
            }

            throw error;
        }
    }

    // Identificar errores conocidos de Prisma
    private isPrismaError(error: unknown, code: string): boolean {
        return (
            typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === code
        );
    }
}
