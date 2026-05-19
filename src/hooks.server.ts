import { db } from '$lib/server';
import { users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
  const userId = event.cookies.get('userId');
  
  console.log('Cookie userId:', userId); // Debug: see if cookie exists
  
  if (userId) {
    try {
      const existingUsers = await db
        .select()
        .from(users)
        .where(eq(users.id, parseInt(userId)));
      
      const user = existingUsers[0];
      
      if (user) {
        event.locals.user = {
          id: user.id,
          email: user.email,
          role: user.role,
        };
        console.log('User loaded:', user.email); // Debug
      } else {
        console.log('No user found for ID:', userId);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  }
  
  const response = await resolve(event);
  return response;
};