import { Test, TestingModule } from '@nestjs/testing';
import { FormulaireCliniqueService } from './formulaire-clinique.service';

describe('FormulaireCliniqueService', () => {
  let service: FormulaireCliniqueService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FormulaireCliniqueService],
    }).compile();

    service = module.get<FormulaireCliniqueService>(FormulaireCliniqueService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
