import { Body, 
         Controller, 
         Delete, 
         Get, 
         HttpCode, 
         HttpStatus, 
         Param, 
         ParseIntPipe, 
         Post, 
         Put } from "@nestjs/common";
import { Categorias } from "../entities/categorias.entity";
import { CategoriasService } from "../services/categorias.service";

@Controller("/categorias")
export class CategoriasController {
  constructor(private readonly CategoriasService: CategoriasService) { }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Categorias[]> {
    return this.CategoriasService.findAll();
  }

  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Categorias> {
    return this.CategoriasService.findById(id);
  }

  @Get('/nome/:nome')
  @HttpCode(HttpStatus.OK)
  findAllBydescricao(@Param('nome') nome: string): Promise<Categorias[]> {
    return this.CategoriasService.findAllByNome(nome);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() categorias: Categorias): Promise<Categorias> {
    return this.CategoriasService.create(categorias);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() categorias: Categorias): Promise<Categorias> {
    return this.CategoriasService.update(categorias);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number){
    return this.CategoriasService.delete(id);
  }
}
