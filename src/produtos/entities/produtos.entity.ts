import { IsNotEmpty } from "class-validator";
import { Column, 
         Entity, 
         ManyToOne, 
         PrimaryGeneratedColumn,
         } from "typeorm";
import { Categorias } from "../../categorias/entities/categorias.entity";

@Entity({name: "tb_produtos"})
export class Produtos {
    @PrimaryGeneratedColumn()
    id: number
     
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string;

    @IsNotEmpty()
    @Column({type: 'decimal', precision: 10, scale: 2,})
    preco: number;

    @ManyToOne(() => Categorias, (categorias) => categorias.produtos, {
        onDelete: "CASCADE"
    })
    categorias: Categorias
}
