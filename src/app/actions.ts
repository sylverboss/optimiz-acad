
"use server";

import { z } from 'zod';

type SubscriptionState = {
  message: string;
  status: 'success' | 'error' | 'idle';
};

export async function subscribeToNewsletter(prevState: SubscriptionState, formData: FormData): Promise<SubscriptionState> {
  const schema = z.object({
    firstName: z.string().min(1, { message: "Veuillez entrer votre prénom." }),
    email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
    audience: z.enum(['reconversion', 'entrepreneur', 'autre']).optional(),
  });

  const parsed = schema.safeParse({
    firstName: formData.get('firstName'),
    email: formData.get('email'),
    audience: formData.get('audience'),
  });

  if (!parsed.success) {
    return { message: parsed.error.errors[0].message, status: 'error' };
  }

  const { firstName, email, audience } = parsed.data;
  const BEEHIIV_API_KEY = process.env.NEXT_PUBLIC_BEEHIIV_API_KEY;
  const BEEHIIV_PUBLICATION_ID = process.env.NEXT_PUBLIC_BEEHIIV_PUBLICATION_ID;

  if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) {
    console.error('Beehiiv API Key or Publication ID is not configured.');
    return { message: 'Le service de newsletter est actuellement indisponible.', status: 'error' };
  }

  // Logique de détermination des tags
  const tags = ['website_signup', 'lead_froid']; // Tags par défaut
    
  // Ajouter le tag d'audience selon le choix
  if (audience === 'reconversion') {
    tags.push('reconversion', 'etape_clarification');
  } else if (audience === 'entrepreneur') {
    tags.push('entrepreneur', 'etape_optimisation');
  } else if (audience === 'autre') {
    tags.push('autre_profil');
  }

  try {
    const response = await fetch(`https://api.beehiiv.com/v2/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${BEEHIIV_API_KEY}`,
      },
      body: JSON.stringify({
        email: email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'website',
        utm_medium: 'homepage_form',
        custom_fields: [
            {
                name: "first_name",
                value: firstName
            }
        ],
        tags: tags,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Beehiiv API Error:', errorData);
      const errorMessage = errorData.errors?.[0]?.message || "Une erreur est survenue.";
      if (errorMessage.includes('is already subscribed')) {
        return { message: 'Vous êtes déjà inscrit !', status: 'success' };
      }
      return { message: `Erreur : ${errorMessage}`, status: 'error' };
    }

    return { message: `Merci ${firstName}, votre inscription est confirmée !`, status: 'success' };

  } catch (error) {
    console.error('Failed to subscribe to newsletter', error);
    return { message: 'Impossible de traiter votre demande. Veuillez réessayer.', status: 'error' };
  }
}
