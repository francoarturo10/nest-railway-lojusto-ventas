
import { IsOptional, IsString, IsNotEmpty, MaxLength, } from 'class-validator';

export class UpdateRolDto {

    @IsOptional()
    @IsString({ message: 'El nombre debe ser un texto' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
    @MaxLength(50, {
        message: 'El nombre no puede superar los 50 caracteres',
    })
    nombre?: string;

    @IsOptional()
    @IsString({ message: 'La descripción debe ser un texto' })
    @MaxLength(255, {
        message: 'La descripción no puede superar los 255 caracteres',
    })
    descripcion?: string;
}
