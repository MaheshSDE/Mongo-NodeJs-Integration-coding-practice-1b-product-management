const Product = require('../models/Product')

const createProduct = async (req, res) => {
  try {
    const {name, category, price, stock} = req.body

    if (!name || !category || price === undefined || stock === undefined) {
      return res.status(400).json({
        message: 'Missing required fields',
      })
    }

    if (typeof price !== 'number' || isNaN(price)) {
      return res.status(400).json({
        message: 'Price must be a valid number',
      })
    }

    if (!Number.isInteger(stock) || stock <= 0) {
      return res.status(400).json({
        message: 'Stock must be a positive integer',
      })
    }

    const product = new Product({
      name,
      category,
      price,
      stock,
    })
    const savedProduct = await product.save()
    res.status(201).json(savedProduct)
  } catch (err) {
    res.status(400).json({message: err.message})
  }
}

module.exports = {createProduct}
