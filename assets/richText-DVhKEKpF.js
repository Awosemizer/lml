function m(t){const n=[],l=/\*\*(.+?)\*\*/g;let e=0,s;for(;s=l.exec(t);)s.index>e&&n.push({text:t.slice(e,s.index)}),n.push({text:s[1],bold:!0}),e=s.index+s[0].length;return e<t.length&&n.push({text:t.slice(e)}),n}const a=/^\s*(?:[-•*])\s+(.*)$/,f=/^\s*\d+[.)]\s+(.*)$/;function x(t){const n=t.replace(/\r\n?/g,`
`).split(`
`),l=[];let e=0;for(;e<n.length;){const s=n[e];if(/^\s*```/.test(s)){const o=[];for(e++;e<n.length&&!/^\s*```\s*$/.test(n[e]);)o.push(n[e++]);e++,l.push({type:"pre",text:o.join(`
`).replace(/\t/g,"    ")});continue}if(!s.trim()){e++;continue}const c=a.test(s)?"ul":f.test(s)?"ol":null;if(c){const o=c==="ul"?a:f,p=[];for(;e<n.length&&o.test(n[e]);)p.push(m(n[e++].match(o)[1]));l.push(c==="ul"?{type:"ul",items:p}:{type:"ol",items:p});continue}const r=[];for(;e<n.length&&n[e].trim()&&!/^\s*```/.test(n[e])&&!a.test(n[e])&&!f.test(n[e]);)r.push(m(n[e++]));l.push({type:"p",lines:r})}return l}function j(t){if(!t)return"";if(t.rich!==void 0)return t.rich;const n=[...t.paragraphs];return t.tab&&n.push("```\n"+t.tab.replace(/\n+$/,"")+"\n```"),n.join(`

`)}function O(t,n,l,e){const s=t.slice(n,l);if(e==="tab")return{text:t.slice(0,n)+"	"+t.slice(l),start:n+1,end:n+1};if(e==="bold"){const i=s||"texto";return{text:t.slice(0,n)+"**"+i+"**"+t.slice(l),start:n+2,end:n+2+i.length}}if(e==="pre"){const i=t.slice(0,n),h=t.slice(l),u=(i&&!i.endsWith(`

`)?i.endsWith(`
`)?`
`:`

`:"")+"```\n",b=s||"e|-----0-----|",y="\n```"+(h.startsWith(`
`)?"":`
`);return{text:i+u+b+y+h,start:i.length+u.length,end:i.length+u.length+b.length}}const c=t.lastIndexOf(`
`,n-1)+1,r=t.indexOf(`
`,l),o=r===-1?t.length:r,p=t.slice(c,o).split(`
`),$=e==="ul"?a:f,d=p.every(i=>$.test(i)),g=p.map((i,h)=>{const u=i.replace(a,"$1").replace(f,"$1");return d?u:e==="ul"?`- ${u}`:`${h+1}. ${u}`}).join(`
`);return{text:t.slice(0,c)+g+t.slice(o),start:c,end:c+g.length}}function R(t,n,l){return t.replace(/\{nombre\}/gi,n).replace(/\{([^{}|]*)\|([^{}|]*)(?:\|([^{}|]*))?\}/g,(e,s,c,r)=>l==="femenino"?s:l==="masculino"?c:r??c)}export{x as a,O as b,R as f,m as p,j as s};
