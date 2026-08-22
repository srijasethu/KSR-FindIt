import { BaseJsonRepository } from './BaseJsonRepository.js';

export class JsonHandoverRepository extends BaseJsonRepository {
  constructor() {
    super('handovers.json');
  }

  async findByMatchId(matchId) {
    return this.findOne((h) => String(h.matchId) === String(matchId));
  }
}
