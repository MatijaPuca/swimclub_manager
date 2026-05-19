import { db } from '../src/lib/server/index';
import { users, schedule, coaches } from '../src/lib/server/db/schema';

// Simple hash for demo (use bcrypt in production)
function simpleHash(str: string): string {
  return Buffer.from(str).toString('base64');
}

async function seed() {
  console.log('🌱 Seeding database...');

  // Clear existing data (optional)
  await db.delete(users);
  await db.delete(coaches);
  await db.delete(schedule);

  // 1. Create admin user
  const adminUser = await db.insert(users).values({
    email: 'admin@swimclub.com',
    passwordHash: simpleHash('admin123'),
    role: 'admin',
  }).returning();

  console.log('✅ Admin user created: admin@swimclub.com / admin123');

  // 2. Create coach users
  const coach1 = await db.insert(users).values({
    email: 'sarah@swimclub.com',
    passwordHash: simpleHash('coach123'),
    role: 'coach',
  }).returning();

  const coach2 = await db.insert(users).values({
    email: 'mike@swimclub.com',
    passwordHash: simpleHash('coach123'),
    role: 'coach',
  }).returning();

  // 3. Create coach profiles
  await db.insert(coaches).values([
    {
      userId: coach1[0].id,
      firstName: 'Sarah',
      lastName: 'Chen',
      specialty: 'Age Group & Technique',
      bio: 'Former NCAA Division I swimmer with 10+ years coaching experience.',
    },
    {
      userId: coach2[0].id,
      firstName: 'Mike',
      lastName: 'Thompson',
      specialty: 'Senior Elite & Endurance',
      bio: 'Olympic trial qualifier, 15 years coaching at national level.',
    },
  ]);

  console.log('✅ Coaches created');

  // 4. Create sample schedule
  await db.insert(schedule).values([
    { dayOfWeek: 1, groupName: 'Age Group (9-12)', startTime: '16:00', endTime: '17:30', location: 'Competition Pool', coachId: 1 },
    { dayOfWeek: 1, groupName: 'Senior Elite', startTime: '17:30', endTime: '19:30', location: 'Competition Pool', coachId: 2 },
    { dayOfWeek: 2, groupName: 'Novice (6-8)', startTime: '16:00', endTime: '17:00', location: 'Teaching Pool', coachId: 1 },
    { dayOfWeek: 2, groupName: 'Age Group (9-12)', startTime: '17:00', endTime: '18:30', location: 'Competition Pool', coachId: 1 },
    { dayOfWeek: 3, groupName: 'Senior Elite', startTime: '05:00', endTime: '07:00', location: 'Competition Pool', coachId: 2 },
    { dayOfWeek: 3, groupName: 'Age Group (9-12)', startTime: '16:00', endTime: '17:30', location: 'Competition Pool', coachId: 1 },
    { dayOfWeek: 4, groupName: 'Novice (6-8)', startTime: '16:00', endTime: '17:00', location: 'Teaching Pool', coachId: 1 },
    { dayOfWeek: 4, groupName: 'Senior Elite', startTime: '17:30', endTime: '19:30', location: 'Competition Pool', coachId: 2 },
    { dayOfWeek: 5, groupName: 'All Groups', startTime: '16:00', endTime: '18:00', location: 'Competition Pool', coachId: 1 },
    { dayOfWeek: 6, groupName: 'Age Group (9-12)', startTime: '08:00', endTime: '09:30', location: 'Competition Pool', coachId: 1 },
    { dayOfWeek: 6, groupName: 'Senior Elite', startTime: '09:30', endTime: '11:30', location: 'Competition Pool', coachId: 2 },
  ]);

  console.log('✅ Schedule created (11 practice slots)');
  console.log('🌱 Seeding complete!');
}

seed().catch(console.error);