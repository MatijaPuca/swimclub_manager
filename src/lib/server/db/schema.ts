import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// Users table (authentication)
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').unique().notNull(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['admin', 'coach', 'swimmer', 'parent'] }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// Add this to your existing schema (after users table)
export const accounts = sqliteTable('accounts', {
  id: text('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  type: text('type').notNull(),
  provider: text('provider').notNull(),
  providerAccountId: text('provider_account_id').notNull(),
  refreshToken: text('refresh_token'),
  accessToken: text('access_token'),
  expiresAt: integer('expires_at'),
  tokenType: text('token_type'),
  scope: text('scope'),
  idToken: text('id_token'),
  sessionState: text('session_state'),
});

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  sessionToken: text('session_token').notNull().unique(),
  userId: integer('user_id').notNull().references(() => users.id),
  expires: integer('expires', { mode: 'timestamp' }).notNull(),
});

export const verificationTokens = sqliteTable('verification_tokens', {
  identifier: text('identifier').notNull(),
  token: text('token').notNull(),
  expires: integer('expires', { mode: 'timestamp' }).notNull(),
});

// Swimmer profiles
export const swimmers = sqliteTable('swimmers', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  birthDate: integer('birth_date', { mode: 'timestamp' }),
  groupName: text('group_name'),
  joinDate: integer('join_date', { mode: 'timestamp' }),
  parentName: text('parent_name'),
  parentPhone: text('parent_phone'),
  parentEmail: text('parent_email'),
});

// Coaches
export const coaches = sqliteTable('coaches', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  specialty: text('specialty'),
  bio: text('bio'),
});

// Practice schedule
export const schedule = sqliteTable('schedule', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  dayOfWeek: integer('day_of_week').notNull(), // 0 = Sunday, 6 = Saturday
  groupName: text('group_name').notNull(),
  startTime: text('start_time').notNull(), // HH:MM
  endTime: text('end_time').notNull(),
  location: text('location'),
  coachId: integer('coach_id').references(() => coaches.id),
});

// Meets
export const meets = sqliteTable('meets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  date: integer('date', { mode: 'timestamp' }).notNull(),
  location: text('location'),
  isActive: integer('is_active', { mode: 'boolean' }).default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// Meet events
export const meetEvents = sqliteTable('meet_events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  meetId: integer('meet_id').references(() => meets.id, { onDelete: 'cascade' }),
  eventName: text('event_name').notNull(),
  distance: integer('distance'),
  stroke: text('stroke'),
  ageGroup: text('age_group'),
});

// Event signups
export const eventSignups = sqliteTable('event_signups', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  swimmerId: integer('swimmer_id').references(() => swimmers.id),
  eventId: integer('event_id').references(() => meetEvents.id),
  signedUpAt: integer('signed_up_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// Results
export const results = sqliteTable('results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  swimmerId: integer('swimmer_id').references(() => swimmers.id),
  eventId: integer('event_id').references(() => meetEvents.id),
  timeSeconds: real('time_seconds').notNull(),
  place: integer('place'),
  isTeamRecord: integer('is_team_record', { mode: 'boolean' }).default(false),
  enteredBy: integer('entered_by').references(() => users.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// News
export const news = sqliteTable('news', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  content: text('content').notNull(),
  isPublished: integer('is_published', { mode: 'boolean' }).default(false),
  createdBy: integer('created_by').references(() => users.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
  publishedAt: integer('published_at', { mode: 'timestamp' }),
});

// Contact form submissions
export const contacts = sqliteTable('contacts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  message: text('message').notNull(),
  isRead: integer('is_read', { mode: 'boolean' }).default(false),
  submittedAt: integer('submitted_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// Payments
export const payments = sqliteTable('payments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  swimmerId: integer('swimmer_id').references(() => swimmers.id),
  amount: real('amount').notNull(),
  stripePaymentId: text('stripe_payment_id'),
  status: text('status', { enum: ['pending', 'paid', 'failed'] }).default('pending'),
  paymentDate: integer('payment_date', { mode: 'timestamp' }),
  seasonYear: integer('season_year'),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

// Email logs
export const emailLogs = sqliteTable('email_logs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  recipientEmail: text('recipient_email').notNull(),
  subject: text('subject').notNull(),
  sentAt: integer('sent_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});