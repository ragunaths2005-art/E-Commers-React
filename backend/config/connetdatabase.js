const mongoose = require('mongoose')

const connectdatabase = () => {
    mongoose.connect(process.env.DB_URL).then((data) => {
        console.log('mongoDB connected to host : ' + data.connection.host)
    })
};


module.exports = connectdatabase;