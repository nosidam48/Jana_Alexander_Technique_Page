import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import routes from "../src/_data/routes.js";
import { blockReason, COOLDOWN_MS } from "../src/assets/contact.js";

const expected = [
  { path: "/", label: "Home", livePath: "/home", stub: false },
  { path: "/benefits/", label: "Benefits of Alexander", livePath: "/benefits-of-alexander", stub: false },
  { path: "/lessons/", label: "Lessons and Workshops", livePath: "/lessons-and-workshops", stub: false },
  { path: "/about/", label: "About Jana", livePath: "/about-jana", stub: false },
  { path: "/faq/", label: "Frequently Asked Questions", livePath: "/frequently-asked-questions", stub: false },
  { path: "/book/", label: "Publication: Your Body Knows", livePath: "/publication-your-body-knows", stub: false },
  { path: "/contact/", label: "Contact Information", livePath: "/contact-information", stub: false },
];

assert.equal(routes.length, expected.length, "route config length");
for (const item of expected) {
  const found = routes.find((route) => route.path === item.path);
  assert.ok(found, `route config is missing ${item.path}`);
  assert.equal(found.label, item.label);
  assert.equal(found.livePath, item.livePath);
  assert.equal(found.stub, item.stub);
}

assert.equal(statSync("src/assets/images/logo.jpg").size, 2790);
assert.equal(statSync("src/assets/images/shannonalex.jpg").size, 16683);
assert.equal(statSync("src/assets/images/abmp-member-logo.png").size, 3768);
assert.equal(statSync("src/assets/images/benefits-lesson.jpg").size, 17067);
assert.equal(statSync("src/assets/images/alexa_pic_1.jpg").size, 35107);
assert.equal(statSync("src/assets/images/P1040683.JPG").size, 9215);
assert.equal(statSync("src/assets/images/web_pic_2.JPG").size, 23171);
assert.equal(statSync("src/assets/images/th1.jpg").size, 3545);
assert.equal(statSync("src/assets/images/your-body-knows-cover.jpg").size, 24675);

const homePath = "_site/index.html";
assert.ok(existsSync(homePath), "home page did not build");
const home = readFileSync(homePath, "utf8");
const text = home.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

assert.match(text, /Move Well - Live Well/);
assert.match(text, /Return to balance - Do what you Love/);
assert.match(text, /Welcome to greater balance and ease/);
assert.match(text, /The most valuable knowledge we can possess is of the use and functioning of the self\./);
assert.match(text, /F\.M\. Alexander/);
assert.match(text, /Port Angeles, WA 98363/);
assert.match(home, /src="\/assets\/images\/shannonalex\.jpg"/);
assert.match(home, /src="\/assets\/images\/logo\.jpg"/);
assert.match(home, /class="page-title"[\s\S]*class="welcome"[\s\S]*class="abmp-seal" href="https:\/\/www\.abmp\.com\/" target="_blank" rel="noopener"/);
const footer = home.slice(home.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(footer, /abmp-member-logo/);
assert.match(footer, /Port Angeles, WA 98363/);
assert.match(footer, /Member, Associated Bodywork &amp; Massage Professionals/);
assert.match(footer, /© Copyright 2026/);
assert.doesNotMatch(home, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(home, /<form/i);

for (const route of routes) {
  assert.match(home, new RegExp(`href="${route.path}"`));
  if (route.path === "/") continue;
  const stubFile = `_site${route.path}index.html`;
  assert.ok(existsSync(stubFile), `missing built stub ${stubFile}`);
  const stub = readFileSync(stubFile, "utf8");
  assert.match(stub, new RegExp(`href="${route.path}"[^>]*aria-current="page"`));
  assert.match(stub, new RegExp(`<h1>${route.label}</h1>`));
}

assert.equal(statSync("_site/assets/images/logo.jpg").size, 2790);
assert.equal(statSync("_site/assets/images/shannonalex.jpg").size, 16683);
assert.equal(statSync("_site/assets/images/abmp-member-logo.png").size, 3768);
assert.equal(statSync("_site/assets/images/benefits-lesson.jpg").size, 17067);
assert.equal(statSync("_site/assets/images/alexa_pic_1.jpg").size, 35107);
assert.equal(statSync("_site/assets/images/P1040683.JPG").size, 9215);
assert.equal(statSync("_site/assets/images/web_pic_2.JPG").size, 23171);
assert.equal(statSync("_site/assets/images/th1.jpg").size, 3545);
assert.equal(statSync("_site/assets/images/your-body-knows-cover.jpg").size, 24675);

const benefits = readFileSync("_site/benefits/index.html", "utf8");
const benefitsText = benefits.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
assert.match(benefitsText, /The Alexander Technique is movement education\. Our bodies are designed for movement, but our tension habits can cause pain and prevent us from doing what we like to do\./);
assert.match(benefitsText, /return our bodies to our natural poise/);
assert.match(benefitsText, /artistic and athletic performance/);
assert.match(benefitsText, /the body\/mind connection/);
assert.match(benefitsText, /upwards of ninety percent of disease is stress-related/);
assert.match(benefitsText, /promoting health and wellbeing/);
assert.match(benefitsText, /British Medical Journal did a study on the Alexander Technique and back pain/);
assert.match(benefitsText, /Click on the video at the top of this page to view!/);
assert.match(benefitsText, /article on Next Avenue\s*, an adult learning site/);
assert.doesNotMatch(benefitsText, /hide_newsletter/);
assert.match(benefits, /<a href="https:\/\/www\.nextavenue\.org\/the-alexander-technique\/\?hide_newsletter=true[^"]*" target="_blank" rel="noopener">article on Next Avenue<\/a>/);
assert.match(benefits, /src="https:\/\/www\.youtube\.com\/embed\/coVXuDjHrfM"/);
assert.match(benefits, /src="\/assets\/images\/benefits-lesson\.jpg"/);
assert.match(benefits, /https:\/\/www\.nextavenue\.org\/the-alexander-technique\//);
assert.doesNotMatch(benefits, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(benefits, /This page will be added in a later slice/);
const benefitsFooter = benefits.slice(benefits.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(benefitsFooter, /abmp-member-logo/);
assert.match(benefitsFooter, /Member, Associated Bodywork &amp; Massage Professionals/);

const lessons = readFileSync("_site/lessons/index.html", "utf8");
const lessonsText = lessons.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
assert.match(lessonsText, /Investing in Alexander Technique is an investment in your health/);
assert.match(lessonsText, /50 minute lesson \(in person\): \$80/);
assert.match(lessonsText, /Online: \$70/);
assert.match(lessonsText, /\$35\.00\/person/);
assert.match(lessonsText, /\(min\. 3 people\)/);
assert.match(lessonsText, /90-min\. session/);
assert.match(lessonsText, /Gift certificates available/);
assert.match(lessonsText, /student discount available/);
assert.match(lessonsText, /Alexander Technique Internation Conference, Frankfurt, Germany, October 20, 2026/);
assert.match(lessonsText, /Standing in the Light:Honest, Authentic Movement/);
assert.match(lessonsText, /Alexander “nurture”/);
assert.match(lessons, /src="\/assets\/images\/alexa_pic_1\.jpg"/);
assert.match(lessons, /<a href="\/contact\/">contact page<\/a>/);
assert.match(lessonsText, /Please use the contact page\s+to set up a lesson or join the mailing list/);
assert.doesNotMatch(lessons, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(lessons, /This page will be added in a later slice/);
const lessonsFooter = lessons.slice(lessons.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(lessonsFooter, /abmp-member-logo/);
assert.match(lessonsFooter, /Port Angeles, WA 98363/);

const about = readFileSync("_site/about/index.html", "utf8");
const aboutText = about.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
assert.match(aboutText, /Jana Tift, Certified Teacher/);
assert.match(aboutText, /Training: The Philadelphia School for the Alexander Technique/);
assert.match(aboutText, /Teaching Member: Alexander Technique International/);
assert.match(aboutText, /Co-Author - Your Body Knows: A Movement Guide for Actors/);
assert.match(aboutText, /practice the principals I learned/);
assert.match(aboutText, /since 1987/);
assert.match(aboutText, /ranging in age from 12 to 82!/);
assert.match(aboutText, /Kirsten Nelsen's Training for Optimal Balance/);
assert.match(aboutText, /Ms\.Tift holds an MFA/);
assert.match(aboutText, /singing “backup” for Andrea Bocelli in his concert “My Christmas\.”/);
assert.match(about, /src="\/assets\/images\/P1040683\.JPG"/);
assert.match(about, /src="\/assets\/images\/web_pic_2\.JPG"/);
assert.match(about, /<a href="\/book\/">Your Body Knows<\/a>/);
assert.doesNotMatch(about, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(about, /src="https?:\/\//);
assert.doesNotMatch(about, /This page will be added in a later slice/);
const aboutFooter = about.slice(about.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(aboutFooter, /abmp-member-logo/);
assert.match(aboutFooter, /Member, Associated Bodywork &amp; Massage Professionals/);

const faq = readFileSync("_site/faq/index.html", "utf8");
const faqText = faq.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const css = readFileSync("src/assets/site.css", "utf8");
assert.match(css, /\.video\s*\{[^}]*width:\s*75%/);
assert.match(faq, /class="video"/);
assert.match(benefits, /class="video"/);
assert.match(faq, /src="https:\/\/www\.youtube\.com\/embed\/YZaUgt8wyoY"/);
assert.match(faq, /<a href="https:\/\/www\.youtube\.com\/watch\?v=nZQFdh41wXU&amp;t=169s" target="_blank" rel="noopener">Change Your Life with the Alexander Technique<\/a>/);
assert.doesNotMatch(faqText, /youtube\.com\/watch/);
assert.match(faqText, /How does the Alexander Technique work\?/);
assert.match(faqText, /long-standing habits of tension\. :\)/);
assert.match(faqText, /mind\/body process/);
assert.match(faqText, /we become un-aware/);
assert.match(faqText, /"less is more\."/);
assert.match(faqText, /TedX talk by my former student, August Berger/);
assert.match(faqText, /Frederick Mathias Alexander \(1869-1955\)/);
assert.match(faqText, /human potential\. Growing up in rural Tasmania/);
assert.match(faqText, /Aldous Huxley, John Dewey and George Bernard Shaw/);
assert.match(faqText, /What is the kinesthetic sense\?/);
assert.match(faq, /src="\/assets\/images\/th1\.jpg"/);
assert.match(faq, /href="http:\/\/www\.alexandertechnique\.com"/);
assert.match(faq, /<a href="\/contact\/">contact page<\/a>/);
assert.doesNotMatch(faq, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(faq, /src="https?:\/\/movewelllivewell/);
assert.doesNotMatch(faq, /This page will be added in a later slice/);
const faqFooter = faq.slice(faq.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(faqFooter, /abmp-member-logo/);
assert.match(faqFooter, /Port Angeles, WA 98363/);

const book = readFileSync("_site/book/index.html", "utf8");
const bookText = book.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
assert.match(bookText, /NOW AVAILABLE!/);
assert.match(bookText, /I am always on the lookout for an acting guide/);
assert.match(bookText, /\(from a reader review\)/);
assert.match(bookText, /Are you ready to move from tension to freedom\?/);
assert.match(bookText, /Your Body Knows, A Movement Guide for Actors/);
assert.match(bookText, /F\.M\. Alexander, Rudolf Laban, and Michael Chekhov/);
assert.match(bookText, /Body facts – Know your body and its design for movement/);
assert.match(bookText, /Movement facts – What is movement\?/);
assert.match(bookText, /Creative Inspiration – Connect your body, mind, and imagination/);
assert.match(bookText, /on Amazon\.com:/);
assert.match(bookText, /5\.0 out of 5 stars Put meaning and action into your work/);
assert.match(bookText, /Reviewed in the United States on June 15, 2021/);
assert.match(bookText, /I am always on the look out for an acting guide/);
assert.match(bookText, /what do I do with my hands\?/);
assert.match(bookText, /And if you're a teacher, you've got a great class here\./);
assert.match(bookText, /Order Your Body Knows from the publisher Routledge\s*\. Also available online at Barnes and Noble and at Amazon\s*\./);
assert.doesNotMatch(bookText, /routledge\.com/);
assert.doesNotMatch(bookText, /barnesandnoble\.com/);
assert.doesNotMatch(bookText, /amazon\.com\//);
assert.match(bookText, /If you read it and like it, please leave a review! And thank you!/);
assert.match(book, /src="\/assets\/images\/your-body-knows-cover\.jpg"/);
assert.match(book, /<a href="https:\/\/www\.routledge\.com\/Your-Body-Knows-A-Movement-Guide-for-Actors-1st-Edition\/Andrews-PhD-Tift-MFA\/p\/book\/9780367258825" target="_blank" rel="noopener">Routledge<\/a>/);
assert.match(book, /<a href="https:\/\/www\.barnesandnoble\.com\/w\/your-body-knows-jana-tift\/1133915248\?ean=9780367258825" target="_blank" rel="noopener">Barnes and Noble<\/a>/);
assert.match(book, /<a href="https:\/\/www\.amazon\.com\/Your-Body-Knows-Movement-Actors\/dp\/036725882X" target="_blank" rel="noopener">Amazon<\/a>/);
assert.doesNotMatch(book, /movewelllivewell\.abmp\.com/);
assert.doesNotMatch(book, /alexandersouthflorida\.abmp\.com/);
assert.doesNotMatch(book, /src="https?:\/\//);
assert.doesNotMatch(book, /This page will be added in a later slice/);
const bookFooter = book.slice(book.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(bookFooter, /abmp-member-logo/);
assert.match(bookFooter, /Port Angeles, WA 98363/);

const contact = readFileSync("_site/contact/index.html", "utf8");
const contactText = contact.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const readme = readFileSync("README.md", "utf8");
assert.match(contactText, /Jana Tift, MFA/);
assert.match(contactText, /Certified Teacher/);
assert.match(contactText, /Alexander Technique/);
assert.match(contactText, /561-702-8752/);
assert.match(contactText, /My practice is currently online and in person on the Olympic Peninsula, in Port Angeles, WA\./);
assert.match(contactText, /Please fill out the form below to set up an online or in-person appointment or to be added to the mailing list\. Thank you for your interest in the Alexander Technique!!/);
assert.match(contactText, /Required Fields:/);
assert.match(contactText, /Please enter at least one way we can contact you:/);
assert.match(contact, /<a href="mailto:jtift@msn\.com" target="_blank" rel="noopener">jtift@msn\.com<\/a>/);
assert.doesNotMatch(contact, /myabmp\.com/);
assert.doesNotMatch(contact, /jtif@(?!t)/);
assert.match(contact, /action="https:\/\/formspree\.io\/f\/YOUR_FORM_ID"/);
assert.match(contact, /method="post"/);
assert.match(contact, /<option>Appointment Inquiry<\/option>/);
assert.match(contact, /<option>Question\/More Information<\/option>/);
assert.match(contact, /<option>Submit a Testimonial<\/option>/);
assert.match(contact, /<option>Join Mailing List<\/option>/);
assert.match(contact, /<option>Other<\/option>/);
assert.match(contact, /name="first_name"/);
assert.match(contact, /name="last_name"/);
assert.match(contact, /name="comment"/);
assert.match(contact, /name="phone"/);
assert.match(contact, /name="email"/);
assert.match(contact, /name="_gotcha"/);
assert.match(contact, /class="contact-hp"/);
assert.match(contact, /src="\/assets\/contact\.js"/);
assert.doesNotMatch(contact, /recaptcha|hcaptcha|turnstile|g-recaptcha/i);
assert.doesNotMatch(contact, /This page will be added in a later slice/);
assert.doesNotMatch(contact, /movewelllivewell\.abmp\.com/);
assert.match(readme, /Madison must create the Formspree form and set the recipient to jtift@msn\.com\./);
assert.equal(blockReason({ honeypot: "http://spam.test" }), "honeypot");
assert.equal(blockReason({ honeypot: "   " }), "");
assert.equal(blockReason({ now: 5_000, sentAt: 5_000 }), "cooldown");
assert.equal(blockReason({ now: 5_000 + COOLDOWN_MS, sentAt: 5_000 }), "");
assert.equal(COOLDOWN_MS, 3 * 60 * 1000);
const contactJs = readFileSync("src/assets/contact.js", "utf8");
assert.match(contactJs, /event\.preventDefault\(\)/);
assert.match(contactJs, /localStorage/);
const contactFooter = contact.slice(contact.indexOf('<footer class="site-footer"'));
assert.doesNotMatch(contactFooter, /abmp-member-logo/);
assert.match(contactFooter, /Member, Associated Bodywork &amp; Massage Professionals/);
const builtPages = [
  ["/", home],
  ["/benefits/", benefits],
  ["/lessons/", lessons],
  ["/about/", about],
  ["/faq/", faq],
  ["/book/", book],
  ["/contact/", contact],
];
for (const [path, html] of builtPages) {
  const mainStart = html.indexOf("<main");
  const mainEnd = html.indexOf('<footer class="site-footer"');
  const main = html.slice(mainStart, mainEnd);
  assert.match(main, /class="page-title"[\s\S]*<h1[\s\S]*class="abmp-seal" href="https:\/\/www\.abmp\.com\/" target="_blank" rel="noopener"/);
  assert.equal(main.match(/abmp-member-logo\.png/g).length, 1, `${path} should show the seal once`);
  assert.match(css, /\.page-title\s*\{[^}]*display:\s*flex/);
  assert.match(css, /\.page-title\s*\{[^}]*justify-content:\s*space-between/);
  assert.match(css, /\.abmp-seal img\s*\{[^}]*width:\s*calc\(91px \* 0\.9\)/);
  assert.doesNotMatch(html.slice(mainEnd), /abmp-member-logo/);
  const anchors = html.match(/<a\b[^>]*>/g) || [];
  assert.ok(anchors.length > 0, `${path} has no links`);
  for (const tag of anchors) {
    const href = tag.match(/href="([^"]*)"/)?.[1] ?? "";
    const external = /^(https?:|mailto:)/i.test(href);
    if (external) {
      assert.match(tag, /target="_blank"/, `${path} external link missing target: ${tag}`);
      assert.match(tag, /rel="noopener"/, `${path} external link missing rel: ${tag}`);
    } else {
      assert.doesNotMatch(tag, /target=/, `${path} internal link opens a new tab: ${tag}`);
    }
  }
}

console.log("ok");
console.log(routes.map((route) => route.path).join(" "));
