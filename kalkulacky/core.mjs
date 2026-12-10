// BuildIQ K01.1 — pure geometry input and unit primitives.
export const LENGTH_UNITS=Object.freeze({mm:0.001,cm:0.01,m:1});
export function decimal(raw,{allowZero=false,integer=false}={}){
 if(typeof raw!=="string"||!/^\d+(?:,\d+)?$/.test(raw.trim())) throw new RangeError("Zadejte číslo s desetinnou čárkou, bez oddělovačů tisíců.");
 const n=Number(raw.trim().replace(",","."));
 if(!Number.isFinite(n)||(!allowZero&&n<=0)||(integer&&(!Number.isSafeInteger(n)||raw.includes(",")))) throw new RangeError("Hodnota je mimo povolený rozsah.");
 return n;
}
export function metres(raw,unit){if(!Object.hasOwn(LENGTH_UNITS,unit))throw new RangeError("Neznámá jednotka.");return positive(decimal(raw)*LENGTH_UNITS[unit]);}
export function positive(n){if(!Number.isFinite(n)||n<=0)throw new RangeError("Rozměr nebo výsledek je mimo povolený rozsah.");return n;}
export function rectangle(a,b){positive(a);positive(b);return {area:positive(a*b),perimeter:positive(2*(a+b))};}
export function cuboid(a,b,h){positive(h);const {area}=rectangle(a,b);return {volume:positive(area*h),surface:positive(2*(area+a*h+b*h))};}
export function withReserve(net,percent){if(!Number.isFinite(net)||net<0||!Number.isFinite(percent)||percent<0)throw new RangeError("Neplatný objem nebo rezerva.");const result=net*(1+percent/100);if(!Number.isFinite(result))throw new RangeError("Výsledek je mimo rozsah.");return result;}
export function format(n){if(!Number.isFinite(n))throw new RangeError("Neplatný výsledek.");if(n!==0&&Math.abs(n)<0.000001)return n.toExponential(6).replace(".",",");return new Intl.NumberFormat("cs-CZ",{maximumFractionDigits:6}).format(n);}
