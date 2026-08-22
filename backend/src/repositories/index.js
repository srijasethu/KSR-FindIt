import { MySqlUserRepository } from './mysql/MySqlUserRepository.js';
import { MySqlLostReportRepository } from './mysql/MySqlLostReportRepository.js';
import { MySqlFoundReportRepository } from './mysql/MySqlFoundReportRepository.js';
import { MySqlMatchRepository } from './mysql/MySqlMatchRepository.js';
import { MySqlConversationRepository } from './mysql/MySqlConversationRepository.js';
import { MySqlNotificationRepository } from './mysql/MySqlNotificationRepository.js';
import { MySqlHandoverRepository } from './mysql/MySqlHandoverRepository.js';

// Real MySQL Repositories as Single Source of Truth
export const userRepository = new MySqlUserRepository();
export const lostReportRepository = new MySqlLostReportRepository();
export const foundReportRepository = new MySqlFoundReportRepository();
export const matchRepository = new MySqlMatchRepository();
export const conversationRepository = new MySqlConversationRepository();
export const notificationRepository = new MySqlNotificationRepository();
export const handoverRepository = new MySqlHandoverRepository();
