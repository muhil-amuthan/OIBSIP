import 'dotenv/config';import bcrypt from 'bcryptjs';import {connectDB} from './db.js';import {normalizeEmail,validEmail,validPassword} from './domain.js';
const email=normalizeEmail(process.env.ADMIN_EMAIL),password=process.env.ADMIN_PASSWORD;
if(!validEmail(email)||!validPassword(password))throw Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ chars, number).');
const {client,db}=await connectDB(process.env.MONGODB_URI,process.env.MONGODB_DB);
try{const users=db.collection('users');const existing=await users.findOne({email});if(existing)throw Error('Email already exists; choose a separate admin account.');await users.insertOne({email,name:'OvenLab admin',role:'admin',verified:true,passwordHash:await bcrypt.hash(password,12),tokenVersion:0,createdAt:new Date()});console.log('Admin created');}finally{await client.close();}
