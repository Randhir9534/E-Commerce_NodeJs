const Product = require('../models/Product');

class ProductController {
    async addProduct(req, res) {
        try {
            const { name, price, categoryId, subcategoryId } = req.body;
            const product = await Product.create({ name, price, categoryId, subcategoryId });
            res.status(201).json({ message: 'Product created', product });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllProducts(req, res) {
        try {
            const products = await Product.aggregate([
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryId',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                { $unwind: '$category' },
                {
                    $lookup: {
                        from: 'subcategories',
                        localField: 'subcategoryId',
                        foreignField: '_id',
                        as: 'subcategory'
                    }
                },
                { $unwind: '$subcategory' },
                {
                    $project: {
                        name: 1,
                        price: 1,
                        'category.name': 1,
                        'subcategory.name': 1
                    }
                }
            ]);
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateProduct(req, res) {
        try {
            const { id } = req.params;
            const { name, price, categoryId, subcategoryId } = req.body;
            const product = await Product.findByIdAndUpdate(id, { name, price, categoryId, subcategoryId }, { new: true });
            res.status(200).json({ message: 'Product updated', product });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async deleteProduct(req, res) {
        try {
            const { id } = req.params;
            await Product.findByIdAndDelete(id);
            res.status(200).json({ message: 'Product deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new ProductController();
