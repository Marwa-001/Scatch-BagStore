const  mongoose = require('mongoose')
mongoose.connect('mongodb://localhost/scatch')
.then(function(){
    console.log("connected")
})
.catch(function(err){
    console.log("not connected", err)
})

module.exports = mongoose.connection