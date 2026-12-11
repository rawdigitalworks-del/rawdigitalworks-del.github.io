/* Single source of truth for the store. Edit here; Home and Store pages both read it. */
const CATS=[
 {id:'experiments',name:'Live experiments',blurb:'Follow transparent digital-product experiments from Raw Digital Works.',icon:'✦'},
 {id:'ai-skills',name:'AI skills',blurb:'Practical self-study kits for AI content creation and freelancing.',icon:'✦'},
 {id:'careers',name:'Careers',blurb:'Resume templates, cover letters and interview answers.',icon:'📄'},
 {id:'ebooks',name:'E-books',blurb:'Short practical PDFs for job seekers and side income.',icon:'📘'},
 {id:'telugu',name:'Telugu · Home business',blurb:'Ready posts and tools for home sellers, in Telugu.',icon:'🧁'},
 {id:'devotional',name:'Devotional',blurb:'Ayyappa Deeksha planner and Saranaghosha, in Telugu with Tenglish.',icon:'🙏'},
 {id:'free',name:'Free downloads',blurb:'Start free: resume template and interview guides.',icon:'🎁'}
];
const PRODUCTS=[
 {id:'one-crore-challenge',cat:'experiments',name:'The ₹1 Crore Challenge',tag:'Pre-launch · Owner-reported counter',price:9,desc:'A planned five-minute collection-counter experience. ₹0 paid ads. One idea. One big challenge. Paid access is not open yet.',url:'one-crore-challenge.html',available:false,cta:'Explore the challenge'},
 {id:'ai-side-hustle',cat:'ai-skills',name:'AI Side Hustle Masterclass',tag:'New · Launch price',price:199,regularPrice:599,desc:'English self-study kit: 8 modules, 100 AI prompts, client outreach templates and a 30-day action plan.',url:'ai-side-hustle.html',buy:'https://rzp.io/rzp/TeHD8RX',img:'ai-side-hustle-cover.jpg',width:900,height:900},
 {id:'career-pack',cat:'careers',name:'RDW Career Pack',tag:'Most popular',price:299,desc:'3 ATS resume templates, 3 cover letters, LinkedIn guide, 200 interview answers and 10 AI prompts.',url:'career-pack.html',buy:'https://rzp.io/rzp/rdw-career-pack',img:'career-pack-cover-v2.png'},
 {id:'get-shortlisted',cat:'ebooks',name:'Get Shortlisted',tag:'Launch price',price:99,desc:'The 30-day interview-call plan for Indian freshers.',url:'ebook-get-shortlisted.html',buy:'https://rzp.io/rzp/rdw-get-shortlisted',img:'ebook-get-shortlisted-v2.png'},
 {id:'ai-proof',cat:'ebooks',name:'AI-Proof Your Career',tag:'Launch price',price:129,desc:'A 21-day ChatGPT skills plan for jobs in India.',url:'ebook-ai-proof-career.html',buy:'https://rzp.io/rzp/rdw-ai-proof-career',img:'ebook-ai-proof-career-v2.png'},
 {id:'safe-side',cat:'ebooks',name:'Safe Side Income with AI',tag:'Launch price',price:149,desc:'Find your first paying client in 30 days, without scams.',url:'ebook-safe-side-income-ai.html',buy:'https://rzp.io/rzp/rdw-safe-side-income',img:'ebook-safe-side-income-ai-v2.png'},
 {id:'bundle',cat:'ebooks',name:'All 3 e-books bundle',tag:'Save ₹28',price:249,desc:'Get Shortlisted + AI-Proof Your Career + Safe Side Income with AI.',url:'ebooks.html'},
 {id:'home-baker',cat:'telugu',name:'Home Baker Pack',tag:'New · Telugu',price:149,desc:'30 designed Telugu posts with captions and a Post Maker tool for home bakers.',url:'home-baker-pack.html',buy:'https://rzp.io/rzp/rdw-home-baker-pack'},
 {id:'ayyappa-planner',cat:'devotional',name:'Ayyappa Deeksha 41-Day Planner',tag:'New · Telugu',price:99,desc:'41-day deeksha planner in Telugu with Tenglish below every line, plus a mobile tick-list.',url:'ayyappa-deeksha-planner.html',buy:'https://rzp.io/rzp/a7S07u2X',img:'ayyappa-planner-cover.jpg'},
 {id:'ayyappa-saranam',cat:'devotional',name:'Ayyappa Saranaghosha 108 (add-on)',tag:'New · Telugu',price:49,desc:'The 108 Saranaghosha in Telugu + Tenglish, PDF and mobile tick-list.',url:'ayyappa-saranaghosha-108.html',buy:'https://rzp.io/rzp/TE2gbZN',img:'ayyappa-saranam-cover.jpg'},
 {id:'starter-kit',cat:'free',name:'Career Starter Kit',tag:'Free',price:0,desc:'Fresher ATS resume template (.docx) + 10 AI prompts for job hunting.',url:'free-resume-template.html'},
 {id:'g-ats',cat:'free',name:'ATS resume format for freshers',tag:'Free guide',price:0,desc:'What recruiter software can and cannot read.',url:'ats-resume-format.html'},
 {id:'g-intro',cat:'free',name:'"Tell me about yourself"',tag:'Free guide',price:0,desc:'A simple answer structure with examples.',url:'tell-me-about-yourself.html'},
 {id:'g-hr',cat:'free',name:'Top 15 HR interview questions',tag:'Free guide',price:0,desc:'The questions that come up most, and how to answer them.',url:'hr-interview-questions.html'}
];
const _e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function pcard(p){const price=p.price?'₹'+p.price:'Free';
 const cover=p.img?`<a class="cover" href="${p.url}"><img src="${p.img}" alt="${_e(p.name)} cover" loading="lazy" width="${p.width||1122}" height="${p.height||1402}" style="width:100%;height:auto;border-radius:10px"></a>`:'';
 const buy=p.buy?`<a class="btn primary" href="${p.buy}" rel="noopener">Buy now - ${price}</a>`:(p.price?`<a class="btn primary" href="${p.url}">See bundle - ${price}</a>`:`<a class="btn primary" href="${p.url}">Get it free</a>`);
 const more=(p.buy||!p.price)?`<a class="btn ghost" href="${p.url}">${p.price?"What's inside":'Details'}</a>`:'';
 const action=p.available===false?`<a class="btn primary" href="${p.url}">${_e(p.cta||'Preview')}</a>`:buy;
 const regular=p.regularPrice?`<del style="color:var(--muted);font-size:.55em;margin-right:8px">₹${p.regularPrice}</del>`:'';
 return `<article class="card product pc" data-cat="${p.cat}">${cover}<span class="status ${p.price&&p.available!==false?'live':'testing'}">${_e(p.tag)}</span><h3>${_e(p.name)}</h3><p>${_e(p.desc)}</p><div class="pc-foot"><div class="price">${regular}${price}</div><div class="pc-btns">${action} ${more}</div></div></article>`;}
