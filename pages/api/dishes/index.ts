import { NextApiRequest, NextApiResponse } from 'next';
import { getAuthUser } from '@/lib/auth';
import { mockDishes } from '@/lib/dishes';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    res.status(200).json({ dishes: mockDishes });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}