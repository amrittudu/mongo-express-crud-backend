const express = require('express');
const app = express();
const routes = require('./routes/route');
const mongo = require('./routes/database')

app.use( express.json() ) ;
app.use(express.urlencoded( { require : false })) ;
mongo() ;

app.listen(3000, () => {
    console.log("server is running on 3000");
})

app.use("/",routes);
