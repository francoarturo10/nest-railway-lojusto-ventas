
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min, MinLength, } from 'class-validator';

export class CreateUsuarioDto {

    @IsString()
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    @MaxLength(100)
    nombre: string;

    @IsString()
    @IsNotEmpty({ message: 'El apellido materno es obligatorio' })
    @MaxLength(100)
    apellidoMat: string;

    @IsString()
    @IsNotEmpty({ message: 'El apellido paterno es obligatorio' })
    @MaxLength(100)
    apellidoPat: string;

    @IsOptional()
    @IsEmail({}, { message: 'El correo electrónico no es válido' })
    @MaxLength(150)
    email?: string;

    @IsString()
    @IsNotEmpty({ message: 'El celular es obligatorio' })
    @MaxLength(20)
    celular: string;

    @IsString()
    @MinLength(8, {
        message: 'La contraseña debe tener al menos 8 caracteres',
    })
    @MaxLength(255)
    contrasenia: string;

    @IsInt({ message: 'El ID del rol debe ser un número entero' })
    @Min(1, { message: 'El ID del rol debe ser mayor que cero' })
    rolId: number;
}
