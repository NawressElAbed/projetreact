import { Module } from '@nestjs/common';
import { FormulaireCliniqueService } from './formulaire-clinique.service';
import { FormulaireCliniqueController } from './formulaire-clinique.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FormulaireClinique } from './entities/formulaire-clinique.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FormulaireClinique])],
  controllers: [FormulaireCliniqueController],
  providers: [FormulaireCliniqueService],
})
export class FormulaireCliniqueModule {}
