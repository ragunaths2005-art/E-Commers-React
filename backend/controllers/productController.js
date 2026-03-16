
const productModel = require('../models/productmodel');

// GET ALL PRODUCTS  /api/v1/products
exports.getProducts = async (req, res, next) => {

    //edhu vandhu search bar la check panna edhu than filter
let query = req.query.keyword ? {//find la call panum
    name: {
        $regex: req.query.keyword,
        $options: 'i'  //option vandhu lowercase uppercase edhuhva erudhanum vara than option use panaum
        //edndha mari letter la erudha adfdha name erudha kamika
    }
} : {}//apadi edhum ila na vara empty {}

const products = await productModel.find(query); //enga thhan call panum

res.json({
    success: true,
    products
})

}


// GET SINGLE PRODUCT /api/v1/products/:id
exports.getSingleProducts = async (req, res, next) => {

try {

    const product = await productModel.findById(req.params.id);

    res.json({
        success: true,
        product
    })

} catch (error) {

    res.status(404).json({
        success: false,
        message: 'Unable to get product with that ID'
    })

}

}