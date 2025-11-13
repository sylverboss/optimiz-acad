"use server";

import { z } from 'zod';

export async function subscribeToNewsletter(prevState: { message: string }, formData: FormData) {
  const schema = z.object({
    email: z.string().email({ message: "Please enter a valid email address." }),
  });

  const parsed = schema.safeParse({
    email: formData.get('email'),
  });

  if (!parsed.success) {
    return { message: `Error: ${parsed.error.errors[0].message}` };
  }

  const email = parsed.data.email;

  // Here you would typically save the email to a database like Firestore.
  // For this example, we'll just log it and return a success message.
  console.log(`New newsletter subscription: ${email}`);
  
  // In a real app, you might have error handling for the DB write.
  // e.g., if (error) return { message: 'Error: Could not subscribe.' };

  return { message: 'Thank you for subscribing!' };
}
