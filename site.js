const names={"cyclone-filteration-system": "Cyclone Filtration System", "paper-band": "Paper Band Filter", "smart-mag": "Smart Mag Magnetic Filter", "sludge-master": "Sludge Master", "oil-skimmer": "Oil Skimmers", "disc-filter": "Disc Filter", "centralised-filtration-system": "Centralised Filtration System", "filter-housing": "Filter Housings", "filter-for-honing-machine": "Honing Machine Oil Filter", "rotary-self-cleaning-filter": "Rotary Self-Cleaning Filter", "filter-media-spare-part": "Filter Media & Spare Parts", "fume-and-dust-cleaner": "Fume & Dust Cleaner", "automotive-industry": "Automotive & Aerospace", "bearing-industry": "Bearings", "steel-industry": "Steel", "bright_bar_industry": "Bright Bars", "aluminum_manufacturing": "Aluminium Manufacturing", "copper_brass_mfg": "Copper & Brass", "chemical-industry": "Chemical Processing", "water_treatment": "Water Treatment & Agriculture", "cleaning-industry": "Cleaning Machines", "index": "Industrial Coolant Filtration Systems", "about": "About Udly Technology", "whatweoffer": "Products", "contact": "Contact Us", "client": "Our Clients", "product_sitemap": "Site Directory", "blog": "Coolant Filtration Guide", "bag_filter-housing": "Bag Filter Housing", "centralise_coolant_filtration_system": "Centralised Coolant Filtration", "compact_band_coolant_filter": "Compact Band Coolant Filter", "compact_band_filter": "Compact Band Filter", "coolant_filtration_system": "Coolant Filtration System", "cyclone_coolant_filtration_system": "Cyclone Coolant Filtration System", "cyclone_filter": "Cyclone Filter", "duplex_filter-housing": "Duplex Filter Housing", "grinding_coolan_filtration_system": "Grinding Coolant Filtration System", "magnetic_coolant_filter": "Magnetic Coolant Filter", "magnetic_coolant_filtration_system": "Magnetic Coolant Filtration System", "magnetic_separator": "Magnetic Separator", "paper_band_coolant_filtration_system": "Paper Band Coolant Filtration System", "paper_band_cum_magnetic_separator": "Paper Band with Magnetic Separator", "rare_earth_magnetic_coolant_filter": "Rare Earth Magnetic Coolant Filter", "rare_earth_magnetic_separator": "Rare Earth Magnetic Separator", "s_s_filter-housing": "Stainless Steel Filter Housing"};
const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(state){menu.setAttribute('aria-expanded',state);nav.classList.toggle('open',state)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}};
const form=document.querySelector('form');
if(form){
 const key=new URLSearchParams(location.search).get('product');
 form.elements.product.value=Object.hasOwn(names,key)?names[key]:'';
 form.onsubmit=e=>{
 e.preventDefault();
 const f=Object.fromEntries(new FormData(form));
 const msg=encodeURIComponent(['Enquiry: '+f.product,f.details,f.person,f.reply].join('\n'));
 location.href=(e.submitter?.value==='wa'?'https://wa.me/919867510745?text=':'mailto:udlysales@gmail.com?subject=Product%20enquiry&body=')+msg;
 };
}
