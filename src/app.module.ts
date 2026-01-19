import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produtos } from './produtos/entities/produtos.entity';
import { Categorias } from './categorias/entities/categorias.entity';
import { ProdutosModule } from './produtos/produtos.module';
import { CategoriasModule } from './categorias/categorias.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'bd_up_games',
      entities: [Produtos, Categorias],
      synchronize: true,
      logging: true,
    }),
      ProdutosModule,
      CategoriasModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
