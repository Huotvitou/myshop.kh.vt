import dbConnect from '@/lib/db';
import jwt from 'jsonwebtoken';

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end();
  await dbConnect();
  const { email, password } = req.body || {};
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
}
