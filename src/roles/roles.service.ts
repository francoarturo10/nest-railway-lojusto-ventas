import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesService {

    constructor(private prisma: PrismaService){}

    async crearRol(data: { nombre: string; descripcion?: string }){
        return await this.prisma.rol.create({data});
    }
}
