// @ts-nocheck
import { VocabularyRepository } from '../../infrastructure/repositories/VocabularyRepository';

export class GetVocabularyUseCase {
  execute() {
    return VocabularyRepository.getUnit1Words();
  }
}

export class GetSectionsUseCase {
  execute() {
    return VocabularyRepository.getSections();
  }
}
