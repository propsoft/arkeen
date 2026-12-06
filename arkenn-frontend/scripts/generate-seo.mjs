import {writeFileSync,mkdirSync} from 'node:fs';
const base=(process.env.SITE_URL||'').replace(/\/$/,'');
if(!/^https:\/\/[^/]+$/.test(base)){console.error('SITE_URL is required, e.g. SITE_URL=https://your-real-domain.example npm run seo:generate');process.exit(1)}
const pages=['/','/about','/services','/industries','/our-approach','/contact',
'/services/accounting-bookkeeping','/services/financial-advisory','/services/taxation-advisory','/services/gst-compliance','/services/corporate-compliance','/services/payroll-management','/services/financial-reporting','/services/business-consulting','/services/virtual-cfo','/services/internal-controls','/services/business-registration','/services/financial-planning',
'/industries/startups','/industries/smes','/industries/manufacturing','/industries/retail-ecommerce','/industries/technology','/industries/professional-services','/industries/real-estate','/industries/healthcare-hospitality'];
const xmlEscape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
mkdirSync('public',{recursive:true});
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+xmlEscape(base+p)+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
console.log('Created robots.txt and sitemap.xml for '+base+' ('+pages.length+' URLs)');
