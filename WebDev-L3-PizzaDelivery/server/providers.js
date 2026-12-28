import nodemailer from 'nodemailer';
export function createMailer(env){
 if(!env.SMTP_HOST||!env.MAIL_FROM)throw Error('Configure SMTP_HOST and MAIL_FROM; verification/reset emails must be delivered.');
 const port=Number(env.SMTP_PORT||587);const transport=nodemailer.createTransport({host:env.SMTP_HOST,port,secure:port===465,...(env.SMTP_USER?{auth:{user:env.SMTP_USER,pass:env.SMTP_PASS}}:{})});
 return {send:(to,subject,text)=>transport.sendMail({from:env.MAIL_FROM,to,subject,text})};
}
export function createPaymentProvider(env){
 if(!env.RAZORPAY_KEY_ID?.startsWith('rzp_test_')||!env.RAZORPAY_KEY_SECRET)throw Error('Razorpay test key ID and secret are required. Live keys are refused.');
 const auth='Basic '+Buffer.from(env.RAZORPAY_KEY_ID+':'+env.RAZORPAY_KEY_SECRET).toString('base64');
 async function request(path,method='GET',body){const r=await fetch('https://api.razorpay.com/v1'+path,{method,headers:{Authorization:auth,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Test payment provider request failed');return r.json();}
 return {keyId:env.RAZORPAY_KEY_ID,secret:env.RAZORPAY_KEY_SECRET,createOrder:({amount,receipt})=>request('/orders','POST',{amount,currency:'INR',receipt}),getPayment:id=>request('/payments/'+encodeURIComponent(id)),capture:(id,amount)=>request('/payments/'+encodeURIComponent(id)+'/capture','POST',{amount,currency:'INR'})};
}
