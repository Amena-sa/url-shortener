const express = require('express')
const URL= require('../models/url')
const router = express.Router()

router.post('/shorten',async(req,res)=>{
    try {
        const{longUrl}=req.body 
        const url = new URL({longUrl})
        await url.save()
        res.status(201).send(url)
    } catch (e) {
      res.status(400).send({error:e.message})  
    }
})

router.get('/:shortUrl',async(req,res)=>{
    try {
        const url = await URL.findOne({shortUrl:req.params.shortUrl})
        if(!url) return res.status(404).send("URL not found")
        url.clicks++
        await url.save()
        res.redirect(url.longUrl)    
    } catch (e) {
        res.status(500).send({error:e.message})
    }
})

router.get('/all/urls',async (req,res)=>{
    const urls=await URL.find({})
    res.send(urls)
})

module.exports=router 