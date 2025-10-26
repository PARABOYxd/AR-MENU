import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { NextApiRequest } from 'next';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager';
}

// Mock user database
const users: User[] = [
  {
    id: '1',
    email: 'admin@restaurant.com',
    name: 'Restaurant Admin',
    role: 'admin'
  }
];

const passwords: Record<string, string> = {
  'admin@restaurant.com': bcrypt.hashSync('admin123', 10)
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: User): string {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): User | null {
  try {
    return jwt.verify(token, JWT_SECRET) as User;
  } catch {
    return null;
  }
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return users.find(user => user.email === email) || null;
}

export function getUserPassword(email: string): string | null {
  return passwords[email] || null;
}

export function createUser(email: string, name: string, password: string): User {
  const id = (users.length + 1).toString();
  const user: User = { id, email, name, role: 'manager' };
  users.push(user);
  passwords[email] = bcrypt.hashSync(password, 10);
  return user;
}

export function getAuthUser(req: NextApiRequest): User | null {
  const token = req.cookies['auth-token'];
  if (!token) return null;
  return verifyToken(token);
}