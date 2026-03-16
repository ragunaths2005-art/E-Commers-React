const express = require('express');
const { getProducts, getSingleProducts } = require('../controllers/productController');
const router = express.Router();

//------------edhu products
router.route('/products').get(getProducts);

//------------edhu singleproducts
router.route('/products/:id').get(getSingleProducts);


//--------router export pananum
// export default router;
module.exports = router ;