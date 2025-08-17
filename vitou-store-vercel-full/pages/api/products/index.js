import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import ensureSeed from '@/lib/seed';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req, res){
  await dbConnect();
  await ensureSeed();
  if (req.method === 'GET'){
    const limit = parseInt(req.query.limit || '0',10);
    const products = await Product.find({}).sort({ createdAt: -1 });
    return res.json(limit ? products.slice(0, limit) : products);
  }
  if (req.method === 'POST'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    const product = await Product.create(req.body);
    return res.json(product);
  }
  res.status(405).end();
}
