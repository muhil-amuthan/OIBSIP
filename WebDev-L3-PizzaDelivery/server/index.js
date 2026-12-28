import 'dotenv/config';import express from 'express';import cron from 'node-cron';import {resolve} from 'node:path';import {fileURLToPath} from 'node:url';import {connectDB} from './db.js';import {createMailer,createPaymentProvider} from './providers.js';import {buildApp,checkLowStock} from './app.js';
const env=process.env;const mailer=createMailer(env),payments=createPaymentProvider(env);const {client,db}=await connectDB(env.MONGODB_URI,env.MONGODB_DB);const app=buildApp({db,client,env,mailer,payments});
const staticDir=fileURLToPath(new URL('../dist/',import.meta.url));app.use(express.static(staticDir));app.get(/.*/,(_req,res)=>res.sendFile(resolve(staticDir,'index.html')));
const scheduler=cron.schedule('*/5 * * * *',()=>checkLowStock(db,mailer,env.ADMIN_ALERT_EMAIL).catch(e=>console.error('Low stock email failed',e.name)),{noOverlap:true});
const server=app.listen(Number(env.PORT||4100),()=>console.log('OvenLab running in Razorpay test mode'));
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>{scheduler.stop();server.close(()=>client.close().then(()=>process.exit(0)));});
