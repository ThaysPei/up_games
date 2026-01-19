import { HttpException, 
         Injectable, 
         HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Produtos } from "../entities/produtos.entity";
import { DeleteResult } from "typeorm/browser";
import { CategoriasService } from "../../categorias/services/categorias.service";

@Injectable()
export class ProdutosService {
    constructor(
        @InjectRepository(Produtos)
        private readonly produtosRepository: Repository<Produtos>,
        private readonly categoriasService: CategoriasService
    ){}
    
    async findAll(): Promise<Produtos[]> {
        return await this.produtosRepository.find({
            relations: {
                categorias: true
            }
        })
    }

    async findById(id: number):Promise<Produtos>{
        const produtos = await this.produtosRepository.findOne({
            where: {
                id,
            },
            relations: {
                categorias : true
            }
        })
        if(!produtos) {
            throw new HttpException('O produto não foi encontrado', HttpStatus.NOT_FOUND,);
        }
            return produtos;
    }

    async findAllByNome(nome: string): Promise<Produtos[]> {
        const produtos = await this.produtosRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categorias : true
            }
        })
        if(!produtos) {
            throw new HttpException('O produto não foi encontrado', HttpStatus.NOT_FOUND)
        }
        return produtos
    }

    async create(produtos: Produtos): Promise<Produtos> {
        await this.categoriasService.findById(produtos.categorias.id)
        return await this.produtosRepository.save(produtos)
    }

    async update(produtos: Produtos): Promise<Produtos> {
        await this.findById(produtos.id)
        await this.categoriasService.findById(produtos.categorias.id)
        return await this.produtosRepository.save(produtos)
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id)
        return await this.produtosRepository.delete(id)
    }
}