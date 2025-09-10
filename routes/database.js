const mongoose = require('mongoose');

const dbpass = '9914173314aA%40'

const connectDB = () => {

    mongoose.connect(`mongodb+srv://amrit:${dbpass}@backenddb.hvraoqp.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB`)
    .then( () => {
        console.log("Connected to atlas db");
    })
    .catch(err => {
        console.log(err);
    })
};

module.exports = connectDB;