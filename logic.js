export function settlement(members,meals,expenses){
 const rows=members.map(m=>({id:m.id,name:m.name,units:meals.filter(x=>x.member===m.id).reduce((n,x)=>n+x.units,0),paid:expenses.filter(x=>x.member===m.id).reduce((n,x)=>n+x.cents,0),cost:0,balance:0}));
 const totalCents=rows.reduce((n,x)=>n+x.paid,0),totalUnits=rows.reduce((n,x)=>n+x.units,0);
 if(totalUnits>0){let assigned=0;const remainder=[];rows.forEach((row,i)=>{let product=totalCents*Math.round(row.units*2),denom=Math.round(totalUnits*2);row.cost=Math.floor(product/denom);assigned+=row.cost;remainder.push({i,r:product%denom});});remainder.sort((a,b)=>b.r-a.r||a.i-b.i);for(let i=0;i<totalCents-assigned;i++)rows[remainder[i].i].cost++;rows.forEach(r=>r.balance=r.paid-r.cost);}
 return {rows,totalCents,totalUnits,rate:totalUnits?totalCents/100/totalUnits:null,unallocated:totalUnits===0?totalCents:0};
}
export function validateUnits(x){return Number.isFinite(x)&&x>0&&x<=100&&Number.isInteger(x*2);}
export function amountToCents(x){if(!/^\d+(?:\.\d{1,2})?$/.test(String(x).trim()))return null;const n=Number(x);return Number.isFinite(n)&&n>0&&n<=1000000?Math.round(n*100):null;}
