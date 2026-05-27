const Product = require('../models/Product');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');

class DashboardController {
  async getSummary(req, res) {
    try {
      const categoryCount = await Category.aggregate([{ $match: { parentId: null } }, { $count: 'totalCategories' }]);
      const subcategoryCount = await SubCategory.aggregate([ { $count: 'totalSubcategories' }]);
      const productCount = await Product.aggregate([{ $count: 'totalProducts' }]);

      const categoryWiseProducts = await Category.aggregate([
        { $match: { parentId: null } },
        {
          $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: 'categoryId',
            as: 'products'
          }
        },
        {
          $project: {
            categoryName: '$name',
            totalProducts: { $size: '$products' }
          }
        }
      ]);
      const subcategoriesWiseProducts=await SubCategory.aggregate([
          {
          $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: 'subcategoryId',
            as: 'products'
          }
        },
        {
          $project: {
            categoryName: '$categoryName',
            subCategoryName:'$name',
            totalProducts: { $size: '$products' }
          }
        }
        ])

      res.status(200).json({
        categoryCount: categoryCount[0]?.totalCategories || 0,
        subcategoryCount: subcategoryCount[0]?.totalSubcategories || 0,
        productCount: productCount[0]?.totalProducts || 0,
        categoryWiseProducts,
        subcategoriesWiseProducts
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new DashboardController();
