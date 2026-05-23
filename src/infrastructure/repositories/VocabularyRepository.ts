// @ts-nocheck
import { UNIT1, SECTIONS } from '../sources/MockDataSource';
import { Word, Section } from '../../domain/entities/Vocabulary';

class VocabularyRepositoryImpl {
  getUnit1Words() {
    // Simulating mapping from raw data source to Domain Entities
    return UNIT1.map(data => new Word(data));
  }

  getSections() {
    return SECTIONS.map(data => new Section(data));
  }
}

export const VocabularyRepository = new VocabularyRepositoryImpl();
