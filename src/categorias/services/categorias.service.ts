import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Categorias } from "../entities/categorias.entity";

@Injectable()
export class CategoriasService {
    constructor(
        @InjectRepository(Categorias)
        private readonly categoriasRepository: Repository<Categorias>
    ) {}

    async findAll(): Promise<Categorias[]> {
        return await this.categoriasRepository.find({
            relations: {
                produtos: true
            }
        });
    }

    async findById(id: number): Promise<Categorias> {
        let categorias = await this.categoriasRepository.findOne({
            where: {
                id
            },
            relations: {
                produtos: true
            }
        });

        if (!categorias) throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
        return categorias;
    }

    async findAllByNome(nome: string): Promise<Categorias[]> {
        return await this.categoriasRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                produtos: true
            }
        })
    }

    async create(Categorias: Categorias): Promise<Categorias> {
        return await this.categoriasRepository.save(Categorias);
    }

    async update(categorias: Categorias): Promise<Categorias> {
        await this.findById(categorias.id);
        return await this.categoriasRepository.save(categorias);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);
        return await this.categoriasRepository.delete(id);
    }
}