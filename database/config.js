const mongoose = require('mongoose');

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.DB_CNN);
        console.log('init mongoose')
    } catch (error) {
        console.log(error);
        throw new Error('error database')
    }
}

module.exports = {
    dbConnection
}

//UCdaosFLqEIMVghY