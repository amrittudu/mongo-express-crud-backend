const Product = require('../models/product.model');

//-----------------
exports.getProducts = async (req, res) => {
    try {

        // products.forEach(e => {
        //     console.log(e.name);
        // });

        const products = await Product.find( {} );
        res.status(200).json(products);
    }
    catch (error) {
        res.status(500).json( {message : error.message});
    }
};

//------------------
exports.updateProduct = async (req,res) => {
    try {
        const {id} = req.params ;
        console.log("inside",id, req.params, req.body) ;
        const product = await Product.updateOne( { _id : id }, { $set : req.body });
    
        if(!product)
            res.status(404).json( { message : "No matching id found." })
    
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);
    }
    catch(error) {
        res.status(500).json( { message : error.message} );
    }
}

//---------------
exports.updateProductUsingPut = async (req,res) => {
    
    try{
        const {id} = req.params;
        console.log(id);

        const product = await Product.findByIdAndUpdate(id, req.body);
        
        if(!product)
            res.status(404).json( { message : "No matching id found." })
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    }
    catch(error) {
        res.status(500).json( { message : error.message} );
    }
}

exports.productFilter =  async (req, res) => {
    try {
        const {name,quantity,price} = req.query;
        const filter = {};
        if(name)
            filter.name = name;
        if(quantity)
            filter.quantity = quantity;
        if(price)
            filter.price = { $gt : price} ;
        console.log(req.query,name,quantity,price);
        const products = await Product.find( filter );
        res.status(200).json(products);

    }
    catch(error) {
        res.status(500).json( {message : error.message});
    }
};

exports.getProductById = async (req, res) => {

    try {
        const { id } = req.params;
        console.log("par", id);
        const products = await Product.findById( id );
        res.status(200).json(products);
    }
    catch(error) {
        res.status(500).json( {message : error.message});
    }
};

exports.addProduct = async (req,res) => {
    try {
        //const product = await Product.create(req.body);
        const product = new Product(req.body);
        await product.save();
        res.status(200).json( product);
        console.log("a new line added here");
    }
    catch(error) {
        res.status(500).json( {message : error.message} )
        //process.exit(1);
    }
}


exports.deleteProduct = async (req,res) => {
    try{
        const {id} = req.params;
        console.log("id",id);
        const product = await Product.findByIdAndDelete(id);
        if(!product) 
            res.status(400).json( { message : `no matching id found for ${id}`});
        else    

        res.status(200).json( {message : `product with ${id} was deleted!`});
    }
    catch(error) {
        res.status(500).json( {message : error.message});
    }
}

