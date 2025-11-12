import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFormulaireCliniqueDto } from './dto/create-formulaire-clinique.dto';
import { UpdateFormulaireCliniqueDto } from './dto/update-formulaire-clinique.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormulaireClinique } from './entities/formulaire-clinique.entity';

@Injectable()
export class FormulaireCliniqueService {
  constructor(
    @InjectRepository(FormulaireClinique) private readonly formulaireCliniqueRepository: Repository<FormulaireClinique>,
  ) {}
  create(createFormulaireCliniqueDto: CreateFormulaireCliniqueDto): Promise<FormulaireClinique> {
    const formulaireClinique = this.formulaireCliniqueRepository.create(createFormulaireCliniqueDto);
    return this.formulaireCliniqueRepository.save(formulaireClinique);
  }

  findAll(): Promise<FormulaireClinique[]> {
    return this.formulaireCliniqueRepository.find();
  }

  async findOne(idformulaireclinique: number): Promise<FormulaireClinique> {
    const formulaireClinique = await this.formulaireCliniqueRepository.findOne({ where: {idformulaireclinique} });
    if (!formulaireClinique) {
      throw new NotFoundException(`Clinique with ID ${idformulaireclinique} not found`);
    }
    return formulaireClinique;
  }

  async update(idformulaireclinique: number, updateFormulaireCliniqueDto: UpdateFormulaireCliniqueDto): Promise<FormulaireClinique> {
    const formulaireClinique = await this.findOne(idformulaireclinique);
    const updatedFormulaireClinique = this.formulaireCliniqueRepository.merge(formulaireClinique, updateFormulaireCliniqueDto);
    return this.formulaireCliniqueRepository.save(updatedFormulaireClinique);
  }

  async remove(idformulaireclinique: number): Promise<void> {
    const result = await this.formulaireCliniqueRepository.delete(idformulaireclinique);
    if (result.affected === 0) {
      throw new NotFoundException(`Clinique with ID ${idformulaireclinique} not found`);
    }
  }
}
