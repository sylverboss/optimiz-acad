
import type { NextApiRequest, NextApiResponse } from 'next';

const BEEHIIV_API_URL = 'https://api.beehiiv.com/v2';
const BEEHIIV_API_KEY = process.env.BEEHIIV_API_KEY;
const BEEHIIV_PUBLICATION_ID = process.env.BEEHIIV_PUBLICATION_ID;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email, firstName } = req.body;

  if (!email || !firstName) {
    return res.status(4.0).json({ message: 'Email and First Name are required' });
  }

  try {
    const response = await fetch(`${BEEHIIV_API_URL}/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${BEEHIIV_API_KEY}`
            },
            body: JSON.stringify({
                email: email,
                double_opt_in: false,
                send_welcome_email: true, // Let Beehiiv handle the welcome email
                utm_source: "Career Assessment",
                custom_fields: [
                    {
                        name: "first_name",
                        value: firstName
                    },
                ],
                tags: ["lead_chaud", "prospect_qualifie"], 
            })
        }
    );

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Beehiiv API Error:", errorData);
        return res.status(response.status).json({ message: 'Error subscribing', details: errorData });
    }

    const data = await response.json();
    res.status(201).json({ message: 'Successfully subscribed!', data });

  } catch (error) {
    console.error("Subscription internal error:", error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
