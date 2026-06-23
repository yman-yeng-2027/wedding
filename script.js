
const target = new Date('March 20, 2027 16:00:00').getTime();
setInterval(()=>{
 const now = new Date().getTime();
 const d = target-now;
 const days=Math.floor(d/(1000*60*60*24));
 document.getElementById('countdown').innerHTML=days+' days until we say I Do';
},1000);
