import { BaseJsonRepository } from './BaseJsonRepository.js';
import { REPORT_STATUS } from '../../models/constants.js';

export class JsonFoundReportRepository extends BaseJsonRepository {
  constructor() {
    super('foundReports.json');
  }

  async findActive() {
    return this.filter((item) => {
      const s = (item.status || '').toUpperCase();
      return s !== REPORT_STATUS.DELETED && s !== REPORT_STATUS.RESOLVED;
    });
  }

  async findByFinderId(finderId) {
    return this.filter((item) => {
      if (String(item.finderId) !== String(finderId)) return false;
      const s = (item.status || '').toUpperCase();
      return s !== REPORT_STATUS.DELETED;
    });
  }

  async softDelete(id) {
    return this.update(id, {
      status: REPORT_STATUS.DELETED,
      deletedAt: new Date().toISOString(),
    });
  }
}
