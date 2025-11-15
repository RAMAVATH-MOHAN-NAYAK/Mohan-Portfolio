const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000
const MONGODB_URI = process.env.MONGODB_URI



mongoose.connect(MONGODB_URI).then(()=>console.log('mongo connected')).catch(err=>console.error(err))

const ContactSchema = new mongoose.Schema({name:String,email:String,message:String,createdAt:{type:Date,default:Date.now}})
const Contact = mongoose.model('Contact',ContactSchema)

app.get('/api/projects', (req,res)=>{
  res.json([
    {index:1,title:'Education platform',description:'Platform to help educators design interactive courses',link:'#'},
    {index:2,title:'Game progress tracker',description:'Progress-tracking app for gamers',link:'#'},
    {index:3,title:'Biomedical collaboration',description:'Tools for collaborative biomedical imaging',link:'#'}
  ])
})

app.post('/api/contact', async (req,res)=>{
  try{
    const c = new Contact(req.body)
    await c.save()
    res.json({ok:true})
  }catch(err){
    res.status(500).json({error:err.message})
  }
})

app.listen(PORT, ()=>console.log('Server listening on',PORT))
