import dbConnect from '@/lib/db';
import Category from '@/lib/models/Category';
import ensureSeed from '@/lib/seed';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req, res){
  await dbConnect();
  await ensureSeed();
  if (req.method === 'GET'){
    const cats = await Category.find({}).sort({ name: 1 });
    return res.json(cats);
  }
  if (req.method === 'POST'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    const c = await Category.create({ name: req.body.name });
    return res.json(c);
  }
  res.status(405).end();
}
