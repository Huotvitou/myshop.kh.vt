import mongoose from 'mongoose';
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: String,
  categoryName: String,
  description: String,
  hot: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
