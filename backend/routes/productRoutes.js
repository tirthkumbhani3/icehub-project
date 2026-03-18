import express from 'express';
import Product from '../models/Product.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// ✅ GET all products (Public - for user side viewing)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// ✅ GET product by ID (Public - for product details)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// ✅ ADD new product (Admin/Seller)
router.post('/', verifyAdminOrSeller, async (req, res) => {
  try {
    const { name, description, price, image } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    const productData = {
      name,
      description,
      price,
      image
    };

    // Only set sellerId if it's a seller, not for admins
    if (req.user?.role === 'seller' && req.user?.id) {
      productData.sellerId = req.user.id;
      productData.createdBy = 'seller';
    } else {
      productData.createdBy = 'admin';
    }

    const newProduct = new Product(productData);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

// ✅ UPDATE product by ID (Admin/Seller only - must be owner or admin)
router.put('/:id', verifyAdminOrSeller, async (req, res) => {
  try {
    const { name, description, price, image } = req.body;
    
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Check authorization: admin can edit all, sellers only their own
    if (req.user.role === 'seller') {
      if (!product.sellerId || product.sellerId.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to edit this product' });
      }
    }

    // Update fields - explicitly update each field if provided
    if (name !== undefined && name !== null) product.name = name;
    if (description !== undefined && description !== null) product.description = description;
    if (price !== undefined && price !== null) product.price = price;
    
    // Image update - handle explicitly to ensure it saves
    if (image !== undefined && image !== null && image !== '') {
      product.image = image;
    }

    console.log('Updating product:', product._id, 'with image:', image ? 'YES' : 'NO');
    
    const updated = await product.save();
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

// ✅ DELETE product by ID (Admin/Seller only - must be owner or admin)
router.delete('/:id', verifyAdminOrSeller, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Check authorization: admin can delete all, sellers only their own
    if (req.user.role === 'seller') {
      if (!product.sellerId || product.sellerId.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to delete this product' });
      }
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

// ✅ Verify Admin or Seller token
function verifyAdminOrSeller(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  // For admin operations, check localStorage data sent in headers
  const adminRole = req.headers['x-admin-role'];
  if (adminRole === 'admin') {
    req.user = { role: 'admin', id: req.headers['x-admin-id'] || 'admin' };
    return next();
  }

  // For seller operations, verify JWT
  if (token) {
    try {
      const decoded = jwt.verify(token, 'icehubsecret');
      if (decoded.role === 'seller') {
        req.user = decoded;
        return next();
      }
    } catch (error) {
      // Continue to check for admin header
    }
  }

  return res.status(401).json({ message: 'Access denied. Admin or Seller token required.' });
}

export default router;
