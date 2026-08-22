import { BaseJsonRepository } from './BaseJsonRepository.js';
import { REPORT_STATUS } from '../../models/constants.js';

export class JsonLostReportRepository extends BaseJsonRepository {
  constructor() {
    super('lostReports.json');
  }

  async findActive(filters = {}) {
    const { search, category, location, page = 1, limit = 50 } = filters;
    const all = await this.findAll();

    let filtered = all.filter((item) => {
      const s = (item.status || '').toUpperCase();
      if (s === REPORT_STATUS.DELETED || s === REPORT_STATUS.RESOLVED) return false;

      if (category && category !== 'All Categories' && item.category !== category) {
        return false;
      }

      if (location && location !== 'All Locations') {
        const matchesLoc =
          item.landmarkId === location || (item.locationLabel || '').includes(location);
        if (!matchesLoc) return false;
      }

      if (search && search.trim()) {
        const q = search.toLowerCase().trim();
        const matchesName = (item.itemName || '').toLowerCase().includes(q);
        const matchesDesc = (item.publicDescription || item.description || '').toLowerCase().includes(q);
        const matchesLoc = (item.locationLabel || '').toLowerCase().includes(q);
        const matchesCat = (item.category || '').toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesLoc && !matchesCat) return false;
      }

      return true;
    });

    // Sort newest first
    filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    const total = filtered.length;
    const startIndex = (Number(page) - 1) * Number(limit);
    const paginated = filtered.slice(startIndex, startIndex + Number(limit));

    return {
      reports: paginated,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    };
  }

  async findByUserId(userId, status = null) {
    return this.filter((item) => {
      if (String(item.userId) !== String(userId)) return false;
      const s = (item.status || '').toUpperCase();
      if (s === REPORT_STATUS.DELETED) return false;
      if (status && status !== 'all') {
        if (status.toUpperCase() === 'ACTIVE' && s !== REPORT_STATUS.ACTIVE) return false;
        if (status.toUpperCase() === 'RESOLVED' && s !== REPORT_STATUS.RESOLVED) return false;
      }
      return true;
    });
  }

  async softDelete(id) {
    return this.update(id, {
      status: REPORT_STATUS.DELETED,
      deletedAt: new Date().toISOString(),
    });
  }
}
