export function convert(raw,unit){
 const s=String(raw).trim();if(!s||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(s))throw Error('Enter a valid numeric temperature.');
 let n=Number(s);if(!Number.isFinite(n))throw Error('Enter a finite temperature.');
 if(!['C','F','K'].includes(unit))throw Error('Select a valid unit.');
 let c=unit==='F'?(n-32)*5/9:unit==='K'?n-273.15:n;
 if(c < -273.15-1e-9)throw Error('Below absolute zero (−273.15 °C / 0 K).');
 c=Math.max(c,-273.15);let f=c*9/5+32,k=c+273.15;
 if(![c,f,k].every(Number.isFinite))throw Error('Value is too large to convert.');
 return {c,f,k};
}
if(typeof document!=='undefined'){
 const form=document.querySelector('#convert'),error=document.querySelector('#error');
 form.addEventListener('submit',e=>{e.preventDefault();error.textContent='';try{
 const values=convert(document.querySelector('#temp').value,document.querySelector('#unit').value);
 for(const [id,suffix] of [['c',' °C'],['f',' °F'],['k',' K']])document.getElementById(id).textContent=Number(values[id].toFixed(6)).toString()+suffix;
 }catch(err){error.textContent=err.message;for(const id of ['c','f','k'])document.getElementById(id).textContent='—';}});
 document.querySelector('#temp').addEventListener('input',()=>{error.textContent='';for(const id of ['c','f','k'])document.getElementById(id).textContent='—';});
 document.querySelector('#unit').addEventListener('change',()=>{error.textContent='';for(const id of ['c','f','k'])document.getElementById(id).textContent='—';});
}
