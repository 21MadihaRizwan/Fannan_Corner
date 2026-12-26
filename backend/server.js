
import express from 'express';import cors from 'cors';import dotenv from 'dotenv';import pg from 'pg';import multer from 'multer';import jwt from 'jsonwebtoken';import crypto from 'crypto';import {v2 as cloudinary} from 'cloudinary';import Razorpay from 'razorpay';
dotenv.config();const app=express();app.use(cors({origin:process.env.FRONTEND_URL||'*'}));app.use(express.json());
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false}});
cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
const rzp=process.env.RAZORPAY_KEY_ID?new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET}):null;
const up=multer({storage:multer.memoryStorage()});
async function init(){await pool.query(`CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,name TEXT,category TEXT,price INT,tag TEXT,img TEXT,description TEXT);CREATE TABLE IF NOT EXISTS testimonials(id TEXT PRIMARY KEY,name TEXT,loc TEXT,rating INT,text TEXT);CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value JSONB);CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,data JSONB,status TEXT DEFAULT 'pending',total INT,created_at TIMESTAMPTZ DEFAULT now());CREATE TABLE IF NOT EXISTS inquiries(id TEXT PRIMARY KEY,data JSONB,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now())`);
const c=await pool.query('SELECT count(*) FROM products');if(+c.rows[0].count==0){const s=[['Sacred Name Calligraphy','calligraphy',1499],['Floral Resin Coasters','resin',999],['Diwali Hamper','hampers',2999],['Family Parcha Scroll','parcha',3999]];for(let i=0;i<s.length;i++)await pool.query('INSERT INTO products VALUES($1,$2,$3,$4,$5,$6,$7)',['p'+i,s[i][0],s[i][1],s[i][2],'Bestseller','','Handmade to order'])}}
const auth=(q,r,n)=>{try{jwt.verify((q.headers.authorization||'').slice(7),process.env.JWT_SECRET);n()}catch{r.status(401).json({error:'unauth'})}};
app.get('/api/products',async(q,r)=>r.json((await pool.query('SELECT *,description AS desc FROM products')).rows));
app.get('/api/testimonials',async(q,r)=>r.json((await pool.query('SELECT * FROM testimonials')).rows));
app.get('/api/settings',async(q,r)=>{const x=await pool.query("SELECT value FROM settings WHERE key='site'");r.json(x.rows[0]?.value||{brand:'Aura & Ink',heroLead:'Custom calligraphy, resin art and heritage Parchas, made to be treasured.',email:'hello@auraandink.in',phone:'+91 90000 00000',address:'India'})});
app.post('/api/inquiries',async(q,r)=>{await pool.query('INSERT INTO inquiries(id,data) VALUES($1,$2)',['i'+Date.now(),q.body]);r.json({ok:1})});
app.post('/api/orders',async(q,r)=>{const id='AI-'+Date.now().toString(36).toUpperCase();await pool.query('INSERT INTO orders(id,data,total) VALUES($1,$2,$3)',[id,q.body,q.body.total]);r.json({id})});
app.post('/api/payment/order',async(q,r)=>{if(!rzp)return r.status(400).json({error:'keys missing'});const o=await rzp.orders.create({amount:q.body.amount*100,currency:'INR'});r.json({...o,keyId:process.env.RAZORPAY_KEY_ID})});
app.post('/api/payment/verify',(q,r)=>{const s=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(q.body.razorpay_order_id+'|'+q.body.razorpay_payment_id).digest('hex');r.json({ok:s==q.body.razorpay_signature})});
app.post('/api/admin/login',(q,r)=>q.body.password==process.env.ADMIN_PASSWORD?r.json({token:jwt.sign({a:1},process.env.JWT_SECRET,{expiresIn:'7d'})}):r.status(401).json({}));
app.post('/api/admin/upload',auth,up.single('image'),(q,r)=>{const s=cloudinary.uploader.upload_stream({folder:'fannan-corner'},(e,x)=>r.json({url:x.secure_url}));s.end(q.file.buffer)});
app.post('/api/admin/products',auth,async(q,r)=>{const p=q.body;p.id='p'+Date.now();await pool.query('INSERT INTO products VALUES($1,$2,$3,$4,$5,$6,$7)',[p.id,p.name,p.category,p.price,p.tag,p.img,p.desc]);r.json(p)});
app.put('/api/admin/products/:id',auth,async(q,r)=>{const p=q.body;await pool.query('UPDATE products SET name=$1,category=$2,price=$3,tag=$4,img=$5,description=$6 WHERE id=$7',[p.name,p.category,p.price,p.tag,p.img,p.desc,q.params.id]);r.json({ok:1})});
app.delete('/api/admin/products/:id',auth,async(q,r)=>{await pool.query('DELETE FROM products WHERE id=$1',[q.params.id]);r.json({ok:1})});
app.post('/api/admin/testimonials',auth,async(q,r)=>{const t=q.body;await pool.query('INSERT INTO testimonials VALUES($1,$2,$3,$4,$5)',['t'+Date.now(),t.name,t.loc,5,t.text]);r.json({ok:1})});
app.delete('/api/admin/testimonials/:id',auth,async(q,r)=>{await pool.query('DELETE FROM testimonials WHERE id=$1',[q.params.id]);r.json({ok:1})});
app.put('/api/admin/settings',auth,async(q,r)=>{await pool.query("INSERT INTO settings VALUES('site',$1) ON CONFLICT(key) DO UPDATE SET value=$1",[q.body]);r.json({ok:1})});
app.get('/api/admin/orders',auth,async(q,r)=>r.json((await pool.query('SELECT * FROM orders ORDER BY created_at DESC')).rows));
app.put('/api/admin/orders/:id/status',auth,async(q,r)=>{await pool.query('UPDATE orders SET status=$1 WHERE id=$2',[q.body.status,q.params.id]);r.json({ok:true})});
app.get('/api/admin/inquiries',auth,async(q,r)=>r.json((await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC')).rows));
init().then(()=>app.listen(process.env.PORT||4000));
