/* Single source of truth for the store. Edit here; Home and Store pages both read it. */
const CATS=[
 {id:'ai-skills',name:'AI skills',blurb:'Practical self-study kits for AI content creation and freelancing.',icon:'✦'},
 {id:'careers',name:'Careers',blurb:'Resume templates, cover letters and interview answers.',icon:'📄'},
 {id:'ebooks',name:'E-books',blurb:'Short practical PDFs for job seekers and side income.',icon:'📘'},
 {id:'telugu',name:'Telugu · Home business',blurb:'Ready posts and tools for home sellers, in Telugu.',icon:'🧁'},
 {id:'money',name:'Money basics',blurb:'Simple budgeting tools for everyday use.',icon:'₹'},
 {id:'tech',name:'Phone & digital safety',blurb:'Practical Android privacy and safety steps.',icon:'🔒'},
 {id:'creators',name:'Creators',blurb:'A repeatable workflow for short videos and stories.',icon:'🎬'},
 {id:'free',name:'Free downloads',blurb:'Start free: resume template and interview guides.',icon:'🎁'}
];
const PRODUCTS=[
 {id:'ai-side-hustle',cat:'ai-skills',name:'AI Side Hustle Masterclass',tag:'New · Launch price',price:199,regularPrice:599,desc:'English self-study kit: 8 modules, 100 AI prompts, client outreach templates and a 30-day action plan.',url:'ai-side-hustle.html',buy:'https://rzp.io/rzp/TeHD8RX',img:'ai-side-hustle-cover.jpg',width:900,height:900},
 {id:'ai-job-21',cat:'careers',name:'The 21-Day AI Job Kit',tag:'Ready · Career plan',price:199,desc:'A practical daily plan to improve your resume, show proof of skills, reach employers and practise interviews with AI.',url:'ebook-21-day-ai-job-kit.html',buy:'https://rzp.io/rzp/PyAiZj0',img:'ebook-21-day-ai-job-kit.jpg',width:600,height:750},
 {id:'ai-work-telugu',cat:'ai-skills',name:'Telugu AI Work & Local Business Kit',tag:'New · Telugu examples',price:199,desc:'A guided workbook for useful AI tasks, local business ideas, copy-ready prompts and a simple action tracker.',url:'telugu-ai-work-kit.html',buy:'https://rzp.io/rzp/cumSnHpq'},
 {id:'home-food-seller',cat:'telugu',name:'Telugu Home Food Seller Kit',tag:'New · Home business',price:149,desc:'Plan a small home-food offer, price it, write Telugu customer messages and track orders with the included workbook.',url:'telugu-home-food-seller-kit.html',buy:'https://rzp.io/rzp/olFIVxbO'},
 {id:'money-map',cat:'money',name:'Money Map: Telugu Budget Workbook',tag:'New · Budget workbook',price:129,desc:'A practical monthly budget, spending log and savings plan workbook with Telugu examples.',url:'telugu-money-map.html',buy:'https://rzp.io/rzp/9VgguaCt'},
 {id:'android-safe',cat:'tech',name:'Android Smart & Safe Telugu Guide',tag:'New · Phone safety',price:99,desc:'Step-by-step checks for Android privacy, permissions, scams, account security and safer everyday use.',url:'android-smart-safe-telugu.html',buy:'https://rzp.io/rzp/EP6xs7zU'},
 {id:'screen-story',cat:'creators',name:'Telugu Screen Story Lab',tag:'New · Creator workbook',price:149,desc:'A repeatable short-video planning workbook with Telugu hooks, story structure, shot planning and a publishing tracker.',url:'telugu-screen-story-lab.html',buy:'https://rzp.io/rzp/GifaS3Z'},
 {id:'career-pack',cat:'careers',name:'RDW Career Pack',tag:'Most popular',price:299,desc:'3 ATS resume templates, 3 cover letters, LinkedIn guide, 200 interview answers and 10 AI prompts.',url:'career-pack.html',buy:'https://rzp.io/rzp/rdw-career-pack',img:'career-pack-cover-v2.png'},
 {id:'get-shortlisted',cat:'ebooks',name:'Get Shortlisted',tag:'Launch price',price:99,desc:'The 30-day interview-call plan for Indian freshers.',url:'ebook-get-shortlisted.html',buy:'https://rzp.io/rzp/rdw-get-shortlisted',img:'ebook-get-shortlisted-v2.png'},
 {id:'ai-proof',cat:'ebooks',name:'AI-Proof Your Career',tag:'Launch price',price:129,desc:'A 21-day ChatGPT skills plan for jobs in India.',url:'ebook-ai-proof-career.html',buy:'https://rzp.io/rzp/rdw-ai-proof-career',img:'ebook-ai-proof-career-v2.png'},
 {id:'safe-side',cat:'ebooks',name:'Safe Side Income with AI',tag:'Launch price',price:149,desc:'Find your first paying client in 30 days, without scams.',url:'ebook-safe-side-income-ai.html',buy:'https://rzp.io/rzp/rdw-safe-side-income',img:'ebook-safe-side-income-ai-v2.png'},
 {id:'bundle',cat:'ebooks',name:'All 3 e-books bundle',tag:'Save ₹28',price:249,desc:'Get Shortlisted + AI-Proof Your Career + Safe Side Income with AI.',url:'ebooks.html'},
 {id:'home-baker',cat:'telugu',name:'Home Baker Pack',tag:'New · Telugu',price:149,desc:'30 designed Telugu posts with captions and a Post Maker tool for home bakers.',url:'home-baker-pack.html',buy:'https://rzp.io/rzp/rdw-home-baker-pack'},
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
