import { PartialType } from '@nestjs/mapped-types';
import { CreateFormulaireCliniqueDto } from './create-formulaire-clinique.dto';

export class UpdateFormulaireCliniqueDto extends PartialType(CreateFormulaireCliniqueDto) {}
