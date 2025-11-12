import { Test, TestingModule } from '@nestjs/testing';
import { FormulaireCliniqueController } from './formulaire-clinique.controller';
import { FormulaireCliniqueService } from './formulaire-clinique.service';

describe('FormulaireCliniqueController', () => {
  let controller: FormulaireCliniqueController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FormulaireCliniqueController],
      providers: [FormulaireCliniqueService],
    }).compile();

    controller = module.get<FormulaireCliniqueController>(FormulaireCliniqueController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
