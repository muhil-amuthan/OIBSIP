export function calculate(source){
 const expr=source.replace(/[×]/g,'*').replace(/[÷]/g,'/').replace(/[−]/g,'-');
 const tokens=expr.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[+*/-]/gi)||[];
 if(tokens.join('')!==expr||!tokens.length)throw Error('Invalid expression');
 let i=0;
 function number(){let sign=1;if(tokens[i]==='-'){sign=-1;i++;}const t=tokens[i++];if(!t||!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t))throw Error('Complete the expression');return sign*Number(t);}
 function term(){let n=number();while(tokens[i]==='*'||tokens[i]==='/'){const op=tokens[i++],b=number();if(op==='/'&&b===0)throw Error('Cannot divide by zero');n=op==='*'?n*b:n/b;}return n;}
 let n=term();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++],b=term();n=op==='+'?n+b:n-b;}
 if(i!==tokens.length||!Number.isFinite(n))throw Error('Invalid or out-of-range result');
 return Number(n.toPrecision(12));
}
if(typeof document!=='undefined'){
 let expr='',done=false;const display=document.querySelector('#display'),err=document.querySelector('#calcError');
 function input(key){err.textContent='';if(key==='C'){expr='';done=false;}else if(key==='⌫'){expr=expr.slice(0,-1);done=false;}else if(key==='='){try{expr=String(calculate(expr||'0'));done=true;}catch(e){err.textContent=e.message;}}else if(/^[0-9.]$/.test(key)){if(done){expr='';done=false;}if(key==='.'&&expr.split(/[+−×÷]/).at(-1).includes('.'))return;expr+=key;}else if(/^[+−×÷]$/.test(key)){done=false;if(!expr&&key!=='−')return;if(/[+−×÷]$/.test(expr)){expr=expr.slice(0,-1)+key;}else expr+=key;}display.textContent=expr||'0';}
 document.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>input(b.dataset.key)));
 document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Enter'&&document.activeElement?.tagName==='BUTTON')return;const aliases={'Enter':'=','Escape':'C','Backspace':'⌫','/':'÷','*':'×','-':'−'};const key=aliases[e.key]||e.key;if(/^[0-9.+−×÷=]$/.test(key)||key==='C'||key==='⌫'){e.preventDefault();input(key);}});
}
