/* SETTINGS — Brevo form action URL (Brevo > Contacts > Forms > form > Share > embed code: <form action="https://...sibforms.com/serve/...">). Empty = popup links to the free template page. */
window.RDW_BREVO_FORM_URL="https://3f563a23.sibforms.com/serve/MUIFAN9rN9_JKhdSI3X9hsS1M8z2Jmw8ena1QxiErk96G0K4yx94QSCzYyHirNz6M4FZJfsaUQXVElOUu5FrUozqcTXTfPxZbQh_k2a46VWtxowT52M82BqIbBGxUb3mR0Hu4NlLUtktcKRUTc-yvWNHL24r9eLggaP9EMFKnzb-UewzTKma-u-TjZVYZgcH2mzIbia6DiuDBN9SBA==";
/* Google Form link for reviews. Empty = review.html sends the review on WhatsApp. */
window.RDW_REVIEW_FORM_URL="https://docs.google.com/forms/d/e/1FAIpQLSca4xlqouJVqSxdMhO4znGBKT5ku2yRyrDBTWsJVJga-dzSCg/viewform";
/* Shared header/footer and mobile menu. */
const PAGES=[['index.html','Home'],['store.html','All kits'],['free-resume-template.html','Free resume'],['content-partner-program.html','Partner Program'],['about.html','About'],['contact.html','Contact']];
const here=location.pathname.split('/').pop()||'index.html';
document.getElementById('top').innerHTML=`<div class="wrap nav"><a class="brand" href="index.html"><img src="logo-rdw-nav.png" alt="Raw Digital Works logo" width="95" height="38">RAW DIGITAL WORKS</a>
<button class="menu" aria-label="Menu" onclick="document.querySelector('.links').classList.toggle('open')">☰</button>
<nav class="links">${PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'on':''}">${t}</a>`).join('')}<a class="btn primary" href="https://wa.me/917995115661">WhatsApp</a></nav></div>`;
document.getElementById('foot').innerHTML=`<div class="wrap"><div class="fgrid"><div><a class="brand" href="index.html"><img src="logo-rdw-nav.png" alt="Raw Digital Works logo" width="95" height="38">RAW DIGITAL WORKS</a><p>Practical digital downloads from Nellore, India.</p></div>
<div><h4>Browse</h4><a href="store.html">All products</a><a href="free-resume-template.html">Free resume kit</a></div>
<div><h4>Support</h4><a href="content-partner-program.html">Content Partner Program</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="https://wa.me/917995115661">WhatsApp 7995115661</a></div>
<div><h4>Policies</h4><a href="refunds.html">Refund policy</a><a href="terms.html">Terms &amp; licence</a><a href="privacy.html">Privacy</a></div></div>
<p class="risk">We do not guarantee interviews, jobs, sales or income. © ${new Date().getFullYear()} RAW DIGITAL WORKS.</p></div>`;

