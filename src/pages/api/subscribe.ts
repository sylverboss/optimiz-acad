import type { NextApiRequest, NextApiResponse } from 'next';

const BEEHIIV_API_URL = 'https://api.beehiiv.com/v2';
const BEEHIIV_API_KEY = process.env.BEEHIIV_API_KEY;
const BEEHIIV_PUBLICATION_ID = process.env.BEEHIIV_PUBLICATION_ID;

// Helper function to handle API requests to Beehiiv
const beehiivApiRequest = async (method: string, endpoint: string, body?: object) => {
    const options: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${BEEHIIV_API_KEY}`,
        },
    };
    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BEEHIIV_API_URL}${endpoint}`, options);

    if (!response.ok) {
        const errorData = await response.json();
        console.error(`Beehiiv API Error (${method} ${endpoint}):`, errorData);
        const message = errorData.errors?.[0]?.message || errorData.message || 'An error occurred with the Beehiiv API.';
        throw new Error(message);
    }

    return response.json();
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) {
        console.error("Beehiiv API configuration is missing.");
        return res.status(500).json({ error: "Configuration de l'API Beehiiv manquante." });
    }

    try {
        if (req.method === 'POST') {
            // Step 1: Create the subscription
            const { email, firstName } = req.body;
            if (!email || !firstName) {
                return res.status(400).json({ error: 'Le prénom et l\'e-mail sont requis.' });
            }

            const data = await beehiivApiRequest(
                'POST',
                `/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`,
                {
                    email,
                    send_welcome_email: true,
                    utm_source: "Optimiz Academy Website",
                    custom_fields: [{ name: "first_name", value: firstName }],
                }
            );

            // Return the subscription ID for the next step
            res.status(201).json({ 
                message: 'Inscription réussie !', 
                subscriptionId: data.data.id
            });

        } else if (req.method === 'PATCH') {
            // Step 2: Add tag to the subscription. 
            // The frontend sends a PATCH, but the Beehiiv API requires a POST to a specific /tags endpoint.
            const { subscriptionId, tag } = req.body;
            if (!subscriptionId || !tag) {
                return res.status(400).json({ error: 'ID d\'abonnement et tag requis.' });
            }

            const data = await beehiivApiRequest(
                'POST', // Correct method for adding tags
                `/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions/${subscriptionId}/tags`, // Correct endpoint
                {
                    tags: [tag], // Correct body format
                }
            );

            res.status(200).json({ message: 'Tag ajouté avec succès.', data });

        } else {
            res.setHeader('Allow', ['POST', 'PATCH']);
            res.status(405).json({ message: `Méthode ${req.method} non autorisée.` });
        }
    } catch (error) {
        console.error("Erreur interne de l'API d'abonnement:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur interne du serveur.' });
    }
}
