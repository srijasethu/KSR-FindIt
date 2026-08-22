import { BaseJsonRepository } from './BaseJsonRepository.js';
import { MATCH_STATUS } from '../../models/constants.js';

export class JsonMatchRepository extends BaseJsonRepository {
  constructor() {
    super('matches.json');
  }

  async findByLostReportId(lostReportId) {
    return this.filter((m) => String(m.lostReportId) === String(lostReportId));
  }

  async findByFoundReportId(foundReportId) {
    return this.filter((m) => String(m.foundReportId) === String(foundReportId));
  }

  async findForUser(userId, lostReportRepo, foundReportRepo) {
    const allMatches = await this.findAll();
    const userLost = await lostReportRepo.filter((l) => String(l.userId) === String(userId));
    const userFound = await foundReportRepo.filter((f) => String(f.finderId) === String(userId));

    const lostIds = new Set(userLost.map((l) => String(l.id)));
    const foundIds = new Set(userFound.map((f) => String(f.finderId ? f.id : '')));

    return allMatches.filter(
      (m) => lostIds.has(String(m.lostReportId)) || foundIds.has(String(m.foundReportId))
    );
  }

  async findDisputes() {
    return this.filter((m) => m.status === MATCH_STATUS.DISPUTED || m.verificationStatus === 'DISPUTED');
  }
}
