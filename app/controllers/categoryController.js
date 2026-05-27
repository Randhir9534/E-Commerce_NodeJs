const Category = require('../models/Category');

class CategoryController {
    async addCategory(req, res) {
        try {
            const { name } = req.body;
            const category = await Category.create({ name });
            res.status(201).json({ message: 'Category created', category });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllCategories(req, res) {
        try {
            const categories = await Category.find();
            res.status(200).json(categories);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateCategory(req, res) {
        try {
            const { id } = req.params;
            const { name } = req.body;
            const category = await Category.findByIdAndUpdate(id, { name }, { new: true });
            res.status(200).json({ message: 'Category updated', category });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async deleteCategory(req, res) {
        try {
            const { id } = req.params;
            await Category.findByIdAndDelete(id);
            res.status(200).json({ message: 'Category deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new CategoryController();