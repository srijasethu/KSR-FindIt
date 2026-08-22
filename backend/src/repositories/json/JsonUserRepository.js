import { BaseJsonRepository } from './BaseJsonRepository.js';

export class JsonUserRepository extends BaseJsonRepository {
  constructor() {
    super('users.json');
  }

  async findByEmail(email) {
    if (!email) return null;
    return this.findOne((user) => (user.email || '').toLowerCase() === email.toLowerCase().trim());
  }

  async findByIdSafe(id) {
    const user = await this.findById(id);
    if (!user) return null;
    const { password, ...safeUser } = user;
    return safeUser;
  }
}
