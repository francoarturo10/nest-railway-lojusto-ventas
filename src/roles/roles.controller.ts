
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) { }

    // GET: http://localhost:3000/roles
    @Get()
    findAll() {
        return this.rolesService.findAll();
    }

    // GET: http://localhost:3000/roles/1
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.rolesService.findOne(id);
    }

    // POST: http://localhost:3000/roles
    @Post()
    create(@Body() createRolDto: CreateRolDto) {
        return this.rolesService.create(createRolDto);
    }

    // PATCH: http://localhost:3000/roles/1
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateRolDto: UpdateRolDto,
    ) {
        return this.rolesService.update(id, updateRolDto);
    }

    // DELETE: http://localhost:3000/roles/1
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.rolesService.remove(id);
    }
}