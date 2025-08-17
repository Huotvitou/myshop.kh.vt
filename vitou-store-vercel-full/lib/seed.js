import Product from '@/lib/models/Product';
import Category from '@/lib/models/Category';

export default async function ensureSeed(){
  const count = await Product.countDocuments();
  if (count > 0) return;
  const categories = ['Gaming','Software','Accessories','Digital Keys','Gift Cards'];
  for (const name of categories) {
    await Category.updateOne({ name }, { $set: { name } }, { upsert: true });
  }
  const prods = [];
  for (let i=1;i<=20;i++){
    prods.push({
      name: `Sample Product ${i}`,
      price: Math.round((9 + i*1.5)*100)/100,
      image: `https://picsum.photos/seed/vitou${i}/600/400`,
      categoryName: categories[i % categories.length],
      description: `This is a demo description for Sample Product ${i}. Gen-Z approved.`,
      hot: i<=5
    });
  }
  await Product.insertMany(prods);
}
