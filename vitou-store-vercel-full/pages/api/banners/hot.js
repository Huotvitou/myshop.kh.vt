import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import ensureSeed from '@/lib/seed';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req, res){
  await dbConnect();
  await ensureSeed();
  if (req.method === 'GET'){
    const hot = await Product.find({ hot: true }).limit(10);
    return res.json(hot);
  }
  if (req.method === 'POST'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    const { id, active } = req.body || {};
    const p = await Product.findByIdAndUpdate(id, { hot: !!active }, { new: true });
    return res.json(p);
  }
  res.status(405).end();
}
