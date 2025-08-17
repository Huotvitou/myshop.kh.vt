import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req, res){
  await dbConnect();
  const { id } = req.query;
  if (req.method === 'GET'){
    const p = await Product.findById(id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    return res.json(p);
  }
  if (req.method === 'PUT'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    const p = await Product.findByIdAndUpdate(id, req.body, { new: true });
    return res.json(p);
  }
  if (req.method === 'DELETE'){
    const user = verifyAuth(req);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    await Product.findByIdAndDelete(id);
    return res.json({ ok: true });
  }
  res.status(405).end();
}
