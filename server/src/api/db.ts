import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Config } from '../config.ts';

export interface Game {
  id: number;
  title: string;
  status: string;
  type: string;
  startDate: string | null;
  endDate: string | null;
  organizationId: number;
  scenarioId: number | null;
  playersCount: number;
  competencies: number[];
}

export interface Scenario {
  id: number;
  title: string;
  description: string;
  folderId: number | null;
  isPublic: boolean;
  competencies: number[];
  organizationId: number;
}

export interface Competency {
  id: number;
  title: string;
  description: string;
  parentId: number | null;
  rubricId: number | null;
}

export interface Skill {
  id: number;
  title: string;
  competencyId: number;
  level: number;
}

export interface Quiz {
  id: number;
  title: string;
  status: string;
  draft: boolean;
  skills: number[];
  organizationId: number;
}

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  role: string;
  organizationId: number;
  position: string;
  avatar: string | null;
  rating: number;
  activity: number;
}

export interface NotificationRecord {
  id: number;
  userId: number;
  title: string;
  text: string;
  type: string;
  read: boolean;
  createdAt: string;
}

export interface FaqArticle {
  id: number;
  sectionId: number;
  title: string;
  text: string;
}

export interface FaqSection {
  id: number;
  title: string;
  icon: string;
  position: number;
}

export class Store {
  games: Game[] = [];
  scenarios: Scenario[] = [];
  competencies: Competency[] = [];
  skills: Skill[] = [];
  quizzes: Quiz[] = [];
  users: UserRecord[] = [];
  notifications: NotificationRecord[] = [];
  faqSections: FaqSection[] = [];
  faqArticles: FaqArticle[] = [];
  organizations: { id: number; name: string; slug: string; logo: string | null }[] = [];
  subscriptions: { id: number; organizationId: number; planId: number; status: string; expiresAt: string }[] = [];
  plans: { id: number; title: string; price: number; period: string; features: string[] }[] = [];
  featureFlags: { id: number; key: string; title: string; enabled: boolean }[] = [];
  tours: { id: number; title: string; type: string; status: string; startDate: string; endDate: string }[] = [];
  aiAssistants: { id: number; name: string; model: string; systemPrompt: string }[] = [];
  aiPrompts: { id: number; title: string; body: string; category: string }[] = [];
  apiTokens: { id: number; name: string; token: string; createdAt: string; lastUsedAt: string | null }[] = [];
  auditLogs: { id: number; userId: number; action: string; ip: string; createdAt: string }[] = [];
  nextId = 1000;

  constructor(config: Config) {
    this.seed();
    this.loadReference(config);
  }

  id(): number {
    return ++this.nextId;
  }

  private seed(): void {
    this.organizations = [
      { id: 1, name: 'Астра', slug: 'astra', logo: null },
    ];
    this.competencies = [
      { id: 1, title: 'Коммуникация', description: 'Навыки деловой коммуникации', parentId: null, rubricId: 1 },
      { id: 2, title: 'Лидерство', description: 'Управление командой и лидерство', parentId: null, rubricId: 2 },
      { id: 3, title: 'Переговоры', description: 'Навыки переговоров', parentId: null, rubricId: 3 },
      { id: 4, title: 'Принятие решений', description: 'Решения в условиях неопределённости', parentId: null, rubricId: 4 },
      { id: 5, title: 'Тайм-менеджмент', description: 'Управление временем', parentId: null, rubricId: 5 },
    ];
    this.skills = [
      { id: 1, title: 'Активное слушание', competencyId: 1, level: 3 },
      { id: 2, title: 'Убеждение', competencyId: 1, level: 2 },
      { id: 3, title: 'Делегирование', competencyId: 2, level: 4 },
      { id: 4, title: 'Мотивация команды', competencyId: 2, level: 3 },
      { id: 5, title: 'Закрытие сделки', competencyId: 3, level: 5 },
    ];
    this.scenarios = [
      { id: 1, title: 'Сложный клиент', description: 'Работа с недовольным клиентом', folderId: null, isPublic: true, competencies: [1, 3], organizationId: 1 },
      { id: 2, title: 'Переговоры о цене', description: 'Снижение цены без потери маржи', folderId: null, isPublic: true, competencies: [3, 4], organizationId: 1 },
      { id: 3, title: 'Конфликт в команде', description: 'Разрешение межличностного конфликта', folderId: null, isPublic: false, competencies: [1, 2], organizationId: 1 },
    ];
    this.games = [
      { id: 1, title: 'Сложный клиент — декабрь', status: 'finished', type: 'standard', startDate: '2026-12-01T10:00:00Z', endDate: '2026-12-01T11:00:00Z', organizationId: 1, scenarioId: 1, playersCount: 8, competencies: [1, 3] },
      { id: 2, title: 'Переговоры о цене — тренировка', status: 'active', type: 'standard', startDate: '2026-12-12T14:00:00Z', endDate: null, organizationId: 1, scenarioId: 2, playersCount: 6, competencies: [3, 4] },
      { id: 3, title: 'Конфликт в команде', status: 'scheduled', type: 'standard', startDate: '2026-12-15T09:00:00Z', endDate: null, organizationId: 1, scenarioId: 3, playersCount: 0, competencies: [1, 2] },
    ];
    this.quizzes = [
      { id: 1, title: 'Коммуникация — входной тест', status: 'published', draft: false, skills: [1, 2], organizationId: 1 },
      { id: 2, title: 'Переговоры — итоговый тест', status: 'published', draft: false, skills: [5], organizationId: 1 },
      { id: 3, title: 'Лидерство — черновик', status: 'draft', draft: true, skills: [3, 4], organizationId: 1 },
    ];
    this.users = [
      { id: 1, name: 'Админ Астра', email: 'admin@example.com', role: 'admin', organizationId: 1, position: 'Администратор', avatar: null, rating: 0, activity: 100 },
      { id: 2, name: 'Менеджер Астра', email: 'manager@example.com', role: 'manager', organizationId: 1, position: 'Менеджер', avatar: null, rating: 720, activity: 85 },
      { id: 3, name: 'Сотрудник Астра', email: 'employee@example.com', role: 'employee', organizationId: 1, position: 'Специалист', avatar: null, rating: 540, activity: 60 },
      { id: 4, name: 'Эксперт Астра', email: 'expert@example.com', role: 'expert', organizationId: 1, position: 'Эксперт-оценщик', avatar: null, rating: 890, activity: 70 },
      { id: 5, name: 'Наблюдатель Астра', email: 'observer@example.com', role: 'observer', organizationId: 1, position: 'Наблюдатель', avatar: null, rating: 0, activity: 20 },
      { id: 6, name: 'Анна Иванова', email: 'anna@example.com', role: 'employee', organizationId: 1, position: 'Менеджер по продажам', avatar: null, rating: 610, activity: 75 },
      { id: 7, name: 'Пётр Смирнов', email: 'petr@example.com', role: 'employee', organizationId: 1, position: 'Старший продавец', avatar: null, rating: 480, activity: 55 },
    ];
    this.notifications = [
      { id: 1, userId: 3, title: 'Игра назначена', text: 'Назначена игра «Переговоры о цене — тренировка»', type: 'game', read: false, createdAt: '2026-12-12T12:00:00Z' },
      { id: 2, userId: 3, title: 'Новый результат', text: 'Оценён результат игры «Сложный клиент — декабрь»', type: 'result', read: false, createdAt: '2026-12-11T16:30:00Z' },
      { id: 3, userId: 3, title: 'Добро пожаловать', text: 'Добро пожаловать в SkillsTrainer!', type: 'system', read: true, createdAt: '2026-12-01T09:00:00Z' },
    ];
    this.faqSections = [
      { id: 1, title: 'Начало работы', icon: 'mdi-help-circle-outline', position: 1 },
      { id: 2, title: 'Игры и сценарии', icon: 'mdi-gamepad-variant', position: 2 },
      { id: 3, title: 'Оценка и компетенции', icon: 'mdi-chart-box', position: 3 },
      { id: 4, title: 'Аккаунт и настройки', icon: 'mdi-cog-outline', position: 4 },
    ];
    this.faqArticles = [
      { id: 1, sectionId: 1, title: 'Как зарегистрироваться?', text: 'Регистрация доступна по ссылке, которую предоставляет администратор организации.' },
      { id: 2, sectionId: 1, title: 'Как войти в систему?', text: 'Используйте email и пароль на странице входа. Если включена двухфакторная аутентификация, введите код из приложения.' },
      { id: 3, sectionId: 2, title: 'Как создать сценарий?', text: 'Раздел «Игры» → «Сценарии» → кнопка «Создать». Заполните описание, выберите компетенции.' },
      { id: 4, sectionId: 2, title: 'Как запустить игру?', text: 'Выберите сценарий, назначьте участников и время старта на странице игры.' },
      { id: 5, sectionId: 3, title: 'Как оценивается результат?', text: 'Оценку ставит эксперт по рубрике компетенции. Результаты видны в разделе «Прогресс».' },
      { id: 6, sectionId: 4, title: 'Как сменить пароль?', text: 'Профиль → «Безопасность» → «Сменить пароль».' },
    ];
    this.plans = [
      { id: 1, title: 'Старт', price: 0, period: 'month', features: ['До 10 пользователей', 'Базовые сценарии', 'Стандартная поддержка'] },
      { id: 2, title: 'Бизнес', price: 49000, period: 'month', features: ['До 100 пользователей', 'Все сценарии', 'Аналитика', 'Приоритетная поддержка'] },
      { id: 3, title: 'Корпоратив', price: 149000, period: 'month', features: ['Безлимит пользователей', 'Кастомные сценарии', 'AI-ассистент', 'Персональный менеджер'] },
    ];
    this.subscriptions = [
      { id: 1, organizationId: 1, planId: 2, status: 'active', expiresAt: '2027-01-01T00:00:00Z' },
    ];
    this.featureFlags = [
      { id: 1, key: 'ai-assistant', title: 'AI-ассистент', enabled: true },
      { id: 2, key: 'voice-agent', title: 'Голосовой агент', enabled: false },
      { id: 3, key: 'external-launch', title: 'Внешняя публикация', enabled: true },
      { id: 4, key: 'championship', title: 'Чемпионаты', enabled: true },
    ];
    this.tours = [
      { id: 1, title: 'Чемпионат продаж 2026', type: 'championship', status: 'active', startDate: '2026-12-01T00:00:00Z', endDate: '2026-12-31T23:59:59Z' },
    ];
    this.aiAssistants = [
      { id: 1, name: 'Тренер по коммуникации', model: 'gpt-4', systemPrompt: 'Ты бизнес-тренер по коммуникации.' },
    ];
    this.aiPrompts = [
      { id: 1, title: 'Разбор игры', body: 'Проанализируй результат игры и дай рекомендации.', category: 'analytics' },
    ];
    this.apiTokens = [
      { id: 1, name: 'Интеграция iSpring', token: 'st_live_••••••••••••••••', createdAt: '2026-11-01T10:00:00Z', lastUsedAt: '2026-12-12T08:00:00Z' },
    ];
  }

  private loadReference(config: Config): void {
    const dir = config.referenceDir;
    if (!existsSync(dir)) return;
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.json')) continue;
      try {
        JSON.parse(readFileSync(resolve(dir, file), 'utf8'));
      } catch {
        // skip invalid
      }
    }
  }
}

export function paginate<T>(items: T[], page: number, perPage: number): { data: T[]; total: number; perPage: number; currentPage: number } {
  const start = (page - 1) * perPage;
  return { data: items.slice(start, start + perPage), total: items.length, perPage, currentPage: page };
}
