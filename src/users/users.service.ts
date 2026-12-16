import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { PasswordService } from './password/password.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly passwordService: PasswordService,
    ) { }

    async findAll() {
        return this.prisma.usuario.findMany({
            select: {
                id: true,
                nombre: true,
                apellidoMat: true,
                apellidoPat: true,
                email: true,
                celular: true,
                fechaRegistro: true,
                estado: true,
                rolId: true,
            },
            orderBy: { id: 'asc' },
        });
    }

    async findOne(id: number) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { id },
            select: {
                id: true,
                nombre: true,
                apellidoMat: true,
                apellidoPat: true,
                email: true,
                celular: true,
                fechaRegistro: true,
                estado: true,
                rolId: true,
            },
        });

        if (!usuario) {
            throw new NotFoundException(`No se encontró el usuario con ID ${id}`);
        }

        return usuario;
    }

    async create(dto: CreateUsuarioDto) {
        const contraseniaHash = await this.passwordService.hash(dto.contrasenia);

        return this.prisma.usuario.create({
            data: {
                nombre: dto.nombre,
                apellidoMat: dto.apellidoMat,
                apellidoPat: dto.apellidoPat,
                email: dto.email,
                celular: dto.celular,
                contrasenia: contraseniaHash,
                rolId: dto.rolId,
            },
            select: {
                id: true,
                nombre: true,
                apellidoMat: true,
                apellidoPat: true,
                email: true,
                celular: true,
                fechaRegistro: true,
                estado: true,
                rolId: true,
            },
        });
    }

    async update(id: number, dto: UpdateUsuarioDto) {
        // Comprueba que el usuario exista antes de actualizarlo.
        await this.findOne(id);

        const { contrasenia, ...datos } = dto;

        return this.prisma.usuario.update({
            where: { id },
            data: {
                ...datos,
                ...(contrasenia
                    ? { contrasenia: await this.passwordService.hash(contrasenia) }
                    : {}),
            },
            select: {
                id: true,
                nombre: true,
                apellidoMat: true,
                apellidoPat: true,
                email: true,
                celular: true,
                fechaRegistro: true,
                estado: true,
                rolId: true,
            },
        });
    }

    async remove(id: number) {
        // Baja lógica: conserva el registro y cambia su estado a inactivo.
        await this.findOne(id);

        return this.prisma.usuario.update({
            where: { id },
            data: { estado: false },
            select: {
                id: true,
                nombre: true,
                apellidoMat: true,
                apellidoPat: true,
                email: true,
                celular: true,
                fechaRegistro: true,
                estado: true,
                rolId: true,
            },
        });
    }
}