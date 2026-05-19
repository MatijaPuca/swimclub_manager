import { db } from '$lib/server';
import { users } from '$lib/server/db/schema';
import { verifyPassword } from '$lib/server/password';
import { eq } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  // If already logged in, redirect to home
  if (locals.user) {
    throw redirect(302, '/');
  }
  return {};
};

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const formData = await request.formData();
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
      return fail(400, { message: 'Email and password required' });
    }

    // Find user by email
    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()));
    
    const user = existingUsers[0];

    if (!user) {
      return fail(401, { message: 'Invalid email or password' });
    }

    // Verify password
    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return fail(401, { message: 'Invalid email or password' });
    }

    // Set session cookie
    cookies.set('userId', String(user.id), {
      path: '/',
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    // IMPORTANT: Use 303 redirect which is standard for POST requests
    throw redirect(303, '/');
  },
};