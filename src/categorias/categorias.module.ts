import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Categorias } from "./entities/categorias.entity";
import { CategoriasController } from "./controllers/categorias.controller";
import { CategoriasService } from "./services/categorias.service";

@Module({
    imports: [TypeOrmModule.forFeature([Categorias])],
    providers: [CategoriasService],
    controllers: [CategoriasController],
    exports: [CategoriasService]
})
export class CategoriasModule {}