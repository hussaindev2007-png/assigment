import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Product ka naam hona lazmi hai"], 
    trim: true,
    index: true 
  },
  description: { 
    type: String, 
    required: [true, "Description zaroori hai"],
    maxlength: [1000, "Description 1000 characters se zyada nahi ho sakti"]
  },
  price: { 
    type: Number, 
    required: [true, "Price batana zaroori hai"],
    min: [0, "Price negative nahi ho sakti"] 
  },
  category: { 
    type: String, 
    required: [true, "Category select karein"],
    lowercase: true,
    trim: true
  },
  isAvailable: { 
    type: Boolean, 
    default: true 
  },
  stock: { 
    type: Number,
    default: 0
  }
}, { 
  timestamps: true 
});

const Product = mongoose.model('Product', productSchema);

export default Product;