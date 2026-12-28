import { MongoClient } from 'mongodb';
import {catalog} from './domain.js';
export async function connectDB(uri,name){
 if(!uri)throw Error('MONGODB_URI required');
 const client=new MongoClient(uri);await client.connect();const db=client.db(name||'ovenlab');
 await db.collection('users').createIndex({email:1},{unique:true});
 await db.collection('orders').createIndex({userId:1,createdAt:-1});
 await db.collection('orders').createIndex({userId:1,activeCheckout:1},{unique:true,partialFilterExpression:{activeCheckout:true}});
 await db.collection('orders').createIndex({gatewayOrder:1},{unique:true,sparse:true});
 await db.collection('orders').createIndex({paymentId:1},{unique:true,sparse:true});
 await db.collection('tokens').createIndex({expiresAt:1},{expireAfterSeconds:0});
 await db.collection('tokens').createIndex({digest:1},{unique:true});
 for(const i of catalog)await db.collection('inventory').updateOne({_id:i.id},{$setOnInsert:{name:i.name,group:i.group,quantity:35,reserved:0,threshold:10,lastAlert:null}},{upsert:true});
 return {client,db};
}
