const ordermodel = require('../models/ordermodel')
const productmodel = require('../models/productmodel')

// crteate order - /api/v1/order

exports.createOrder = async (req, res, next) => {

    const cardItems = req.body;
    const amount = Number(cardItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)).toFixed(2);//tofixed two digital ha varum  //0 la erudhu initial value
    const status = "Pending"

    const order = await ordermodel.create({ cardItems, amount, status })


    //----updating product stock 

    cardItems.forEach(async (item) => {

        const product = await productmodel.findById(item.product._id);

        product.stock = product.stock - item.qty;
        await product.save();
    });

    // for (const item of cardItems) {
    //     const product =await productmodel.findById(item.product._id);

    //     product.stock =  product.stock - item.qty;
    //     await product.save();
    // };


    // console.log(amount,'amount')
    // console.log(status)

    // reduce() // edha motha data vaa oru single value va mnathanum na reduce() use pananum

    // console.log(req.body, 'Data')//clg la erudhu varudha nu check pantradhuku 

    // ordermodel.create()

    res.json({
        success: true,
        // message: "Success Order works!"
        order
    })
}