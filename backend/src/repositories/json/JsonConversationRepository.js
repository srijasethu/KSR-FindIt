import { BaseJsonRepository } from './BaseJsonRepository.js';

export class JsonConversationRepository extends BaseJsonRepository {
  constructor() {
    super('conversations.json');
  }

  async findForUser(userId) {
    return this.filter(
      (c) => String(c.finderId) === String(userId) || String(c.claimantId) === String(userId)
    );
  }

  async findByMatchId(matchId) {
    return this.findOne((c) => String(c.matchId) === String(matchId));
  }

  async addMessage(conversationId, message) {
    const conv = await this.findById(conversationId);
    if (!conv) return null;

    const messages = Array.isArray(conv.messages) ? conv.messages : [];
    messages.push(message);

    return this.update(conversationId, {
      messages,
      lastMessageAt: new Date().toISOString(),
    });
  }
}
