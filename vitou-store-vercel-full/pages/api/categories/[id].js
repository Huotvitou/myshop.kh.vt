import dbConnect from '@/lib/db';
import Category from '@/lib/models/Category';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req, res){
  await dbConnect();
  const { id } = req.query;
  if (req.method === 'DELETE'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    await Category.findByIdAndDelete(id);
    return res.json({ ok: true });
  }
  res.status(405).end();
}
