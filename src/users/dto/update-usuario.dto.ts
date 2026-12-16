
import {
    IsBoolean,
    IsEmail,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
    Min,
    MinLength,
} from 'class-validator';

export class UpdateUsuarioDto {

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombre?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidoMat?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidoPat?: string;

    @IsOptional()
    @IsEmail({}, { message: 'El correo electrónico no es válido' })
    @MaxLength(150)
    email?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    celular?: string;

    @IsOptional()
    @IsString()
    @MinLength(8)
    @MaxLength(255)
    contrasenia?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    rolId?: number;

    @IsOptional()
    @IsBoolean({ message: 'El estado debe ser verdadero o falso' })
    estado?: boolean;
}
