import {mkdir,cp,writeFile,readFile,rm} from 'node:fs/promises';
const output='public-demo';await rm(output,{recursive:true,force:true});await mkdir(output);
const dirs=['WebDev-L1-LandingPage','WebDev-L1-Portfolio','WebDev-L1-TemperatureConverter','WebDev-L2-Calculator','WebDev-L2-TributePage','WebDev-L2-ToDoApp','WebDev-L2-LoginAuthentication'];
for(const name of dirs)await cp(name,output+'/'+name,{recursive:true});
await cp('hub.css',output+'/hub.css');
const index=await readFile('index.html','utf8');
await writeFile(output+'/index.html',index.replace('href="WebDev-L3-PizzaDelivery/README.md"','href="https://github.com/muhil-amuthan/OIBSIP/tree/main/WebDev-L3-PizzaDelivery"'));
console.log('Seven static demo folders copied; backend sources and env files excluded.');
