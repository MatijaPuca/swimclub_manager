import { db } from '$lib/server';
import { users, schedule } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const allUsers = await db.select().from(users);
  const allSchedule = await db.select().from(schedule);
  
  return { 
    users: allUsers,
    scheduleCount: allSchedule.length 
  };
};