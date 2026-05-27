const Subcategory = require('../models/SubCategory');

class SubcategoryController {
    async addSubcategory(req, res) {
        try {
            const { name, categoryId } = req.body;
            const subcategory = await Subcategory.create({ name, categoryId });
            res.status(201).json({ message: 'Subcategory created', subcategory });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllSubcategories(req, res) {
        try {
            const subcategories = await Subcategory.aggregate([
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
                    $project: {
                        name: 1,
                        'category.name': 1
                    }
                }
            ]);
            res.status(200).json(subcategories);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateSubcategory(req, res) {
        try {
            const { id } = req.params;
            const { name, categoryId } = req.body;
            const subcategory = await Subcategory.findByIdAndUpdate(id, { name, categoryId }, { new: true });
            res.status(200).json({ message: 'Subcategory updated', subcategory });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async deleteSubcategory(req, res) {
        try {
            const { id } = req.params;
            await Subcategory.findByIdAndDelete(id);
            res.status(200).json({ message: 'Subcategory deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new SubcategoryController();
