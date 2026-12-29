(function(root){
"use strict";
const required=["title","date","creator","source","license","review","certainty","description"];
function bounds(values){
 if(!Array.isArray(values)||values.length!==4||values.some(v=>v===null||v===undefined||String(v).trim()===""))throw Error("Enter all four actual bounds.");
 const [s,w,n,e]=values.map(Number);
 if(![s,w,n,e].every(Number.isFinite)||s>=n||w>=e||s < -85.05112878||n>85.05112878||w < -180||e>180)throw Error("Invalid bounds: south < north, west < east, within Web Mercator limits. Dateline-crossing rasters need tiles or separate rasters.");
 return [[s,w],[n,e]];
}
function sourceUrl(s){let u;try{u=new URL(s)}catch{throw Error("Provide a valid source URL.")}if(!["https:","http:"].includes(u.protocol)||u.username||u.password)throw Error("Source URL must use HTTP or HTTPS.");return u.href}
function metadata(d){
 const m={};for(const key of required){if(typeof d[key]!=="string"||!d[key].trim())throw Error("Complete the source and evidence fields.");m[key]=d[key].trim().slice(0,1500)}
 m.source=sourceUrl(m.source);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(m.review)||isNaN(Date.parse(m.review)))throw Error("Enter a valid review date.");
 if(!d.rights)throw Error("Confirm reuse permission.");
 return m;
}
function checkGeoJSON(d){
 let count=0,positions=0;
 function pos(a){if(!Array.isArray(a)||a.length<2||a.length>3||a.some(x=>typeof x!=="number"||!Number.isFinite(x))||Math.abs(a[0])>180||Math.abs(a[1])>85.05112878)throw Error("Invalid coordinates; use WGS84 longitude, latitude within Web Mercator limits.");if(++positions>100000)throw Error("Too many positions for this learning tool. Simplify the dataset.");return a;}
 function line(a,min=2){if(!Array.isArray(a)||a.length<min)throw Error("Malformed GeoJSON coordinate sequence.");a.forEach(pos)}
 function ring(a){line(a,4);let x=a[0],y=a.at(-1);if(x.length!==y.length||x.some((v,i)=>v!==y[i]))throw Error("Polygon rings must be closed.")}
 function array(a,fn){if(!Array.isArray(a)||!a.length)throw Error("Empty or malformed GeoJSON geometry.");a.forEach(fn)}
 function geom(g,depth=0){if(!g||depth>12||g.crs)throw Error("Missing, deeply nested or non-WGS84 geometry.");const c=g.coordinates;switch(g.type){
 case "Point":pos(c);break;case "MultiPoint":array(c,pos);break;case "LineString":line(c);break;case "MultiLineString":array(c,x=>line(x));break;case "Polygon":array(c,ring);break;case "MultiPolygon":array(c,p=>array(p,ring));break;case "GeometryCollection":array(g.geometries,x=>geom(x,depth+1));break;default:throw Error("Unsupported GeoJSON geometry.");}}
 function feature(f){if(!f||f.type!=="Feature"||f.crs||!f.geometry||f.properties!==null&&(typeof f.properties!=="object"||Array.isArray(f.properties)))throw Error("Invalid GeoJSON feature.");if(++count>5000)throw Error("Too many features; simplify the dataset.");geom(f.geometry)}
 if(!d||d.crs)throw Error("Export the data to WGS84 GeoJSON without a custom CRS.");
 if(d.type==="FeatureCollection")array(d.features,feature);else if(d.type==="Feature")feature(d);else{geom(d);count=1}return {count,positions};
}
const api={bounds,sourceUrl,metadata,checkGeoJSON};if(typeof module!=="undefined")module.exports=api;else root.MapLab=api;
})(globalThis);
