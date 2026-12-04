export const day = () => new Date().toISOString().slice(0,10);
export function solved(b){return b.every((v,i)=>v===(i+1)%b.length);}
export function move(b,i,n){const z=b.indexOf(0);if(!Number.isInteger(i)||i<0||i>=b.length||Math.abs(i%n-z%n)+Math.abs(Math.floor(i/n)-Math.floor(z/n))!==1)return false;[b[i],b[z]]=[b[z],b[i]];return true;}
export function puzzle(date,n=3){let s=2166136261;for(const c of date)s=Math.imul(s^c.charCodeAt(0),16777619)>>>0;const b=Array.from({length:n*n},(_,i)=>(i+1)%(n*n));let prev=-1;for(let j=0;j<n*n*12;j++){s=(Math.imul(s,1664525)+1013904223)>>>0;const z=b.indexOf(0),a=b.map((_,i)=>i).filter(i=>i!==prev&&Math.abs(i%n-z%n)+Math.abs(Math.floor(i/n)-Math.floor(z/n))===1);move(b,a[s%a.length],n);prev=z;}if(solved(b))move(b,b.length-2,n);return b;}
export function verify(date,n,moves){if(![3,4,5].includes(n)||!Array.isArray(moves)||moves.length>2000)return false;const b=puzzle(date,n);return moves.every(i=>move(b,i,n))&&solved(b);}
