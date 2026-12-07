export const types={bag:'充氣袋',box:'硬盒',pouch:'自立袋',can:'圓罐',bottle:'寶特瓶',triangle:'飯糰',tube:'軟管',cup:'杯裝',tray:'餐盒',flat:'平口袋',glass:'玻璃瓶'};
export const defaults=await fetch(new URL('../../data/products.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('商品資料載入失敗');return r.json()});
export function newProduct(){return {...defaults[0],id:crypto.randomUUID(),name:'新商品',texture:''}}
