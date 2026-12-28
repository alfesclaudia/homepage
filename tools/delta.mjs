import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const r = Math.sqrt(3) / 2;
const tau = 2 * Math.PI;

// Log of y^6 |Delta(x+iy)|, invariant under S and T.
// Move z into the usual fundamental domain before using the product.
function logNorm(x,y) {
  while (true) {
    x -= Math.round(x);
    const a=x*x+y*y;
    if (a >= 1-1e-14) break;
    x = -x/a;
    y /= a;
  }
  const theta=tau*x;
  const radius=Math.exp(-tau*y);
  let result=6*Math.log(y)-tau*y;
  // |q| <= exp(-pi*sqrt(3)) < 0.00434. Six factors suffice here.
  for (let n=1, power=radius; n<=6; n++,power*=radius) {
    result+=12*Math.log1p(power*(power-2*Math.cos(n*theta)));
  }
  return result;
}
const centralValue=logNorm(0.5,r);
function magnitude(u,v) {
  // w = u+iv, z = 1/2 + i*(sqrt(3)/2)*(1-iw)/(1+iw).
  const a=1-u*u-v*v;
  if (a<=0) return null;
  const den=(1-v)*(1-v)+u*u;
  const x=0.5+2*r*u/den, y=r*a/den;
  return Math.exp(logNorm(x,y)-centralValue);
}

function check() {
  const q = Math.exp(-tau);
  const deltaI = q - 24*q**2 + 252*q**3 - 1472*q**4 + 4830*q**5 - 6048*q**6;
  assert(Math.abs(Math.exp(logNorm(0,1))-deltaI)<1e-14);
  for (const [x,y] of [[.2,.1],[-.2,1.3],[2.5,.9],[.925,.003]]) {
    const a=x*x+y*y;
    assert(Math.abs(logNorm(x,y)-logNorm(-x/a,y/a))<1e-9);
    assert(Math.abs(logNorm(x,y)-logNorm(x+1,y))<1e-9);
    assert(Math.abs(magnitude(x/4,y/4)-magnitude(-x/8-r*y/4,r*x/4-y/8))<1e-10);
  }
  assert.equal(magnitude(0,0),1);
  assert.equal(magnitude(1,0),null);
}
check();

function int32(n) {
  const b=Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const content=Buffer.concat([Buffer.from(type),data]);
  return Buffer.concat([int32(data.length),content,int32(crc32(content))]);
}
function png(path,N,rgb) {
  const ihdr=Buffer.concat([int32(N),int32(N),Buffer.from([8,2,0,0,0])]);
  const buffer=Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),
    chunk('IHDR',ihdr),chunk('IDAT',deflateSync(rgb,{level:9})),chunk('IEND',Buffer.alloc(0))]);
  writeFileSync(path,buffer);
}
const white=[255,255,255];
function draw(name,N,k,color) {
  const bytes=Buffer.alloc(N*(N*3+1));
  for (let j=0;j<N;j++) {
    for(let i=0;i<Math.ceil(N/2);i++) {
      let red=0,green=0,blue=0;
      for(let m=0;m<k;m++) for(let n=0;n<k;n++) {
        const u=(i+(m+0.5)/k)*2/N-1,v=1-(j+(n+0.5)/k)*2/N;
        const t=magnitude(u,v);
        const c=t===null ? white:color(t);
        red+=c[0];green+=c[1];blue+=c[2];
      }
      const offset=j*(N*3+1)+1;
      for (let x of [i,N-1-i]) {
        bytes[offset+x*3]=Math.round(red/(k*k));
        bytes[offset+x*3+1]=Math.round(green/(k*k));
        bytes[offset+x*3+2]=Math.round(blue/(k*k));
      }
    }
  }
  png(name,N,bytes);
}

// The eight colours encode successively larger invariant magnitudes.
// A nonlinear scale separates the two nearby critical values.
const colors=[white,[226,244,240],[182,228,218],[121,199,186],[55,161,154],
              [0,117,118],[0,82,92],[13,47,63]];
function bands(x) {
  const scale=1-Math.pow(Math.max(0,1-Math.pow(x,1.65)),.68);
  return colors[Math.min(7,Math.floor(scale*8))];
}
const small=[white,[112,189,176],[0,118,114],[0,80,85]];
function mark(x) {
  return small[Math.min(3,Math.floor(Math.pow(x,1.72)*4))];
}
const output=new URL('../docs/assets/',import.meta.url);
draw(new URL("delta.png",output),1024,5,bands);
draw(new URL("mark.png",output),144,10,mark);
