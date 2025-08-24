const express = require('express')
const router = express.Router()
const ownerModel=require('../models/owner-model')

if(process.env.NODE_ENV == "development"){
    router.post('/create', async (req, res) => {
        let owners = await ownerModel.find()
        if(owners.length >= 1){
            return res.status(503).send("you do not have permissions")
        }

        let {fullname, email, password} = req.body

        let createdOwner = await ownerModel.create({
            fullname,
            email,
            password
        })

        res.status(201).send("owner created")
    })
}

router.get('/admin', function (req, res) {
    let success = req.flash("success")
    res.render("createproducts", {success})
})

module.exports = router