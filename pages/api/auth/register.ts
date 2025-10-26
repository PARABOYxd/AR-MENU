import { NextApiRequest, NextApiResponse } from 'next';
import { findUserByEmail, createUser, generateToken, comparePassword, getUserPassword } from '@/lib/auth';
import { serialize } from 'cookie';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: 'Email, password, and name are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      const hashedPassword = getUserPassword(email);
      if (hashedPassword) {
        const passwordMatch = await comparePassword(password, hashedPassword);
        if (passwordMatch) {
          const token = generateToken(existingUser);
          res.setHeader('Set-Cookie', serialize('auth-token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/'
          }));
          return res.status(200).json({
            message: 'Login successful',
            user: { id: existingUser.id, email: existingUser.email, name: existingUser.name, role: existingUser.role }
          });
        }
      }
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = createUser(email, name, password);
    const token = generateToken(user);

    res.setHeader('Set-Cookie', serialize('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    }));

    res.status(201).json({
      message: 'Registration successful',
      user: { id: user.id, email: user.email, name: user.name, role: user.role }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}