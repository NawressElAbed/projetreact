import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { FormulaireCliniqueService } from './formulaire-clinique.service';
import { CreateFormulaireCliniqueDto } from './dto/create-formulaire-clinique.dto';
import { UpdateFormulaireCliniqueDto } from './dto/update-formulaire-clinique.dto';
import { FormulaireClinique } from './entities/formulaire-clinique.entity';


@Controller('formulaire-clinique')
export class FormulaireCliniqueController {
  constructor(private readonly formulaireCliniqueService: FormulaireCliniqueService) {}

  @Post()
  create(@Body() createFormulaireCliniqueDto: CreateFormulaireCliniqueDto): Promise<FormulaireClinique> { 
    return this.formulaireCliniqueService.create(createFormulaireCliniqueDto);
  }

  @Get()
   findAll(): Promise<FormulaireClinique[]> {
    return this.formulaireCliniqueService.findAll();
  }

  @Get(':idformulaireclinique')
  findOne(@Param('idformulaireclinique') idformulaireclinique: string): Promise<FormulaireClinique> {
    return this.formulaireCliniqueService.findOne(+idformulaireclinique);
  }

  @Put(':idformulaireclinique')
  update(@Param('idformulaireclinique') idformulaireclinique: string, @Body() updateFormulaireCliniqueDto: CreateFormulaireCliniqueDto): Promise<FormulaireClinique> {
    return this.formulaireCliniqueService.update(+idformulaireclinique, updateFormulaireCliniqueDto);
  }

  @Delete(':idformulaireclinique')
  remove(@Param('idformulaireclinique') idformulaireclinique: string): Promise<void> {
    return this.formulaireCliniqueService.remove(+idformulaireclinique);
  }
}
