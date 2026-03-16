/* ═══════════════════════════════════════════════
   Deloitte Austin Market Intelligence Terminal
   script.js — Data, State & UI Logic
   ═══════════════════════════════════════════════ */

/* ─── COMPANY DATA ─────────────────────────────── */
const COS = [
  {
    id:"DELL", ticker:"DELL", name:"Dell Technologies", sector:"Technology Hardware",
    founded:1984, hq:"Round Rock, TX (Austin Metro)", employees:120000, stage:"Public", web:"dell.com",
    desc:"Global leader in personal computing, enterprise solutions, and IT infrastructure. Strong legacy systems dependency creates significant AI modernization opportunity.",
    ai:78, dm:82,
    revenue:{"2021":94224,"2022":101197,"2023":102301,"2024":88425},
    customers:{total:180000, ent:98000, smb:62000, con:20000, churn:4.2, nps:42},
    sales:{deals:14200, deal:6400, days:87, win:38, pipe:91000},
    web_v:{mo:28400000, bounce:41, sess:"4:12", org:62, paid:28, dir:10},
    it:{tot:4200, cloud:1100, sec:680, soft:940, inf:1480},
    svcs:["Enterprise Hardware","Cloud Solutions","Security","Data Storage","Managed Services","PC as a Service"],
    opps:["Supply chain optimization","Customer service automation","Predictive maintenance","Sales forecasting","Security threat detection"],
    stack:["VMware","SAP","Salesforce","Azure","ServiceNow"],
    contacts:[
      {n:"Michael Dell",   t:"Chairman & CEO",       e:"m.dell@dell.com"},
      {n:"Jeff Clarke",    t:"Vice Chairman & COO",   e:"jeff.clarke@dell.com"},
      {n:"Tom Sweet",      t:"CFO",                   e:"tom.sweet@dell.com"}
    ],
    news:[
      {d:"2024-11-12", h:"Dell expands AI PC lineup with new XPS series featuring neural processing units"},
      {d:"2024-10-28", h:"Dell Technologies reports Q3 earnings, AI infrastructure demand surges 40%"},
      {d:"2024-09-15", h:"Partnership announced with NVIDIA for enterprise AI server solutions"}
    ]
  },
  {
    id:"INDEED", ticker:"INDEED", name:"Indeed (Recruit Holdings)", sector:"HR Technology",
    founded:2004, hq:"Austin, TX", employees:14000, stage:"Subsidiary", web:"indeed.com",
    desc:"World's largest job site operating as a Recruit Holdings subsidiary. Significant AI integration underway but fragmented across business units.",
    ai:71, dm:76,
    revenue:{"2021":3600,"2022":4000,"2023":3800,"2024":3950},
    customers:{total:3200000, ent:45000, smb:890000, con:2265000, churn:12.1, nps:38},
    sales:{deals:48000, deal:82, days:14, win:44, pipe:3900},
    web_v:{mo:580000000, bounce:62, sess:"6:44", org:78, paid:14, dir:8},
    it:{tot:890, cloud:320, sec:110, soft:240, inf:220},
    svcs:["Job Listings","Resume Search","Sponsored Jobs","Indeed Hire","Assessments","Virtual Interviews"],
    opps:["Job matching enhancement","Candidate screening automation","Fraud detection","Salary insights engine","Recruiter copilot"],
    stack:["AWS","Kafka","Elasticsearch","React","Python/ML"],
    contacts:[
      {n:"Chris Hyams",  t:"CEO",             e:"c.hyams@indeed.com"},
      {n:"Maggie Hulce", t:"EVP & GM Employer",e:"m.hulce@indeed.com"}
    ],
    news:[
      {d:"2024-11-05", h:"Indeed launches AI-powered job matching overhaul, reducing time-to-hire by 30%"},
      {d:"2024-10-20", h:"Indeed cuts 1,000 jobs as automation absorbs operational roles"},
      {d:"2024-09-08", h:"New Indeed Smart Sourcing tool uses generative AI to write job descriptions"}
    ]
  },
  {
    id:"BUMBLE", ticker:"BMBL", name:"Bumble Inc.", sector:"Social Technology",
    founded:2014, hq:"Austin, TX", employees:1800, stage:"Public", web:"bumble.com",
    desc:"Women-first dating and social networking platform. Brand-led tech company with growing AI personalization needs across matching and safety.",
    ai:62, dm:71,
    revenue:{"2021":765,"2022":903,"2023":1007,"2024":1050},
    customers:{total:42000000, ent:0, smb:0, con:42000000, churn:22.4, nps:31},
    sales:{deals:3200000, deal:22, days:0, win:0, pipe:0},
    web_v:{mo:14200000, bounce:38, sess:"9:22", org:44, paid:36, dir:20},
    it:{tot:124, cloud:58, sec:18, soft:32, inf:16},
    svcs:["Dating App","BFF Friend Finder","Bumble Bizz","Bumble Premium","Spotlight/SuperSwipe"],
    opps:["Compatibility matching ML","Content moderation AI","Safety & verification AI","Churn prediction","Push notification personalization"],
    stack:["GCP","Firebase","TensorFlow","Swift/Kotlin","Braze"],
    contacts:[
      {n:"Lidiane Jones",    t:"CEO", e:"l.jones@bumble.com"},
      {n:"Anu Subramanian",  t:"CFO", e:"a.subramanian@bumble.com"}
    ],
    news:[
      {d:"2024-11-14", h:"Bumble announces AI photo verification to combat catfishing"},
      {d:"2024-10-30", h:"Q3 revenue beats estimates; paying users decline 9% YoY"},
      {d:"2024-09-22", h:"Bumble acquires Geneva social app to expand beyond dating"}
    ]
  },
  {
    id:"BIGCOMMERCE", ticker:"BIGC", name:"BigCommerce", sector:"E-Commerce SaaS",
    founded:2009, hq:"Austin, TX", employees:1100, stage:"Public", web:"bigcommerce.com",
    desc:"Open SaaS e-commerce platform for fast-growing and enterprise brands. Mid-market focus creates a strong AI consulting entry point for catalog, merchandising, and conversion.",
    ai:69, dm:78,
    revenue:{"2021":220,"2022":280,"2023":305,"2024":320},
    customers:{total:60000, ent:8000, smb:52000, con:0, churn:8.4, nps:44},
    sales:{deals:4800, deal:4200, days:42, win:29, pipe:20200},
    web_v:{mo:2100000, bounce:44, sess:"3:54", org:55, paid:33, dir:12},
    it:{tot:87, cloud:34, sec:12, soft:28, inf:13},
    svcs:["Storefront Platform","B2B Commerce","Headless Commerce","Multi-Storefront","Checkout Customization","Apps Marketplace"],
    opps:["Product recommendation engine","Dynamic pricing AI","Search & merchandising","Inventory forecasting","Abandoned cart recovery AI"],
    stack:["AWS","React","Node.js","Stencil","Stripe","Klaviyo"],
    contacts:[
      {n:"Brent Bellm",  t:"CEO", e:"b.bellm@bigcommerce.com"},
      {n:"Daniel Lentz", t:"CFO", e:"d.lentz@bigcommerce.com"}
    ],
    news:[
      {d:"2024-11-01", h:"BigCommerce launches AI-powered product descriptions and SEO tools"},
      {d:"2024-10-15", h:"Partnership with Google Cloud expands AI capabilities for merchants"},
      {d:"2024-09-10", h:"BigCommerce B2B Edition sees 45% growth as enterprise clients expand"}
    ]
  },
  {
    id:"WPENGINE", ticker:"WPE", name:"WP Engine", sector:"Cloud Hosting / SaaS",
    founded:2010, hq:"Austin, TX", employees:900, stage:"Private", web:"wpengine.com",
    desc:"WordPress digital experience platform serving agencies, enterprises, and publishers. Strong AI consulting opportunity around content operations and developer productivity.",
    ai:58, dm:72,
    revenue:{"2021":185,"2022":220,"2023":252,"2024":270},
    customers:{total:95000, ent:4200, smb:90800, con:0, churn:9.8, nps:52},
    sales:{deals:7200, deal:2800, days:28, win:34, pipe:20200},
    web_v:{mo:1800000, bounce:47, sess:"3:28", org:64, paid:24, dir:12},
    it:{tot:62, cloud:28, sec:9, soft:16, inf:9},
    svcs:["Managed WordPress","Genesis Framework","Local Dev Tool","Atlas Headless","Smart Search","Flywheel"],
    opps:["AI content generation tools","Security threat AI","Performance optimization","Smart site migration","Developer copilot integration"],
    stack:["GCP","Kubernetes","PHP/WordPress","React","Elasticsearch"],
    contacts:[
      {n:"Heather Brunner", t:"Executive Chairman", e:"h.brunner@wpengine.com"},
      {n:"Shawn Yeager",    t:"CEO",                e:"s.yeager@wpengine.com"}
    ],
    news:[
      {d:"2024-11-08", h:"WP Engine raises $57M growth equity to accelerate AI content platform"},
      {d:"2024-10-22", h:"New Smart Search powered by OpenAI integration launched for enterprise tier"},
      {d:"2024-09-18", h:"WP Engine acquires Delicious Brains plugin portfolio to expand dev tools"}
    ]
  },
  {
    id:"BAZAARVOICE", ticker:"BV", name:"Bazaarvoice", sector:"MarTech / Reviews",
    founded:2005, hq:"Austin, TX", employees:1400, stage:"Private", web:"bazaarvoice.com",
    desc:"User-generated content and ratings platform for retail brands. High opportunity for AI-driven sentiment analysis and content authenticity verification.",
    ai:55, dm:64,
    revenue:{"2021":192,"2022":208,"2023":221,"2024":235},
    customers:{total:7000, ent:3200, smb:3800, con:0, churn:6.8, nps:39},
    sales:{deals:890, deal:22000, days:94, win:26, pipe:19700},
    web_v:{mo:480000, bounce:52, sess:"2:48", org:48, paid:38, dir:14},
    it:{tot:44, cloud:18, sec:7, soft:12, inf:7},
    svcs:["Ratings & Reviews","Q&A","Visual UGC","Syndication Network","Influencer Marketing","Insights Analytics"],
    opps:["Review authenticity detection","Sentiment analysis at scale","Review summarization AI","Moderation automation","Competitor benchmarking AI"],
    stack:["AWS","Hadoop","Spark","Java","Tableau"],
    contacts:[
      {n:"Joe Davis",    t:"CEO",       e:"j.davis@bazaarvoice.com"},
      {n:"Keith Nealon", t:"President", e:"k.nealon@bazaarvoice.com"}
    ],
    news:[
      {d:"2024-10-28", h:"Bazaarvoice launches AI Review Authenticity Score for retail partners"},
      {d:"2024-09-30", h:"Expanded syndication network reaches 1.7B shoppers globally"},
      {d:"2024-08-15", h:"New partnership with Walmart Connect for first-party review data"}
    ]
  },
  {
    id:"OPCITY", ticker:"OPC", name:"Opcity (Realtor.com)", sector:"PropTech",
    founded:2015, hq:"Austin, TX", employees:600, stage:"Subsidiary", web:"opcity.com",
    desc:"Real estate lead matching platform owned by News Corp / Realtor.com. AI-powered agent matching with significant room for deeper ML application.",
    ai:66, dm:70,
    revenue:{"2021":88,"2022":104,"2023":118,"2024":125},
    customers:{total:45000, ent:1200, smb:43800, con:0, churn:14.2, nps:35},
    sales:{deals:6200, deal:1800, days:18, win:41, pipe:11200},
    web_v:{mo:3800000, bounce:58, sess:"4:02", org:68, paid:22, dir:10},
    it:{tot:28, cloud:12, sec:4, soft:8, inf:4},
    svcs:["Lead Qualification","Agent Matching","Concierge Service","Transaction Coordination","Analytics Dashboard"],
    opps:["Lead scoring optimization","Agent performance prediction","Market timing AI","Automated follow-up sequences","Price prediction models"],
    stack:["AWS","Twilio","Salesforce","Python","React"],
    contacts:[
      {n:"Ben Rubenstein", t:"President", e:"b.rubenstein@opcity.com"}
    ],
    news:[
      {d:"2024-11-10", h:"Opcity AI matching engine updated with new behavioral scoring signals"},
      {d:"2024-10-05", h:"Realtor.com integrates Opcity leads into unified platform experience"}
    ]
  },
  {
    id:"CIRRUS", ticker:"CRUS", name:"Cirrus Logic", sector:"Semiconductor",
    founded:1984, hq:"Austin, TX", employees:1900, stage:"Public", web:"cirrus.com",
    desc:"Fabless semiconductor company specializing in audio and voice chips. Apple-dependent revenue model. AI opportunity in edge inference chip design tools and R&D operations.",
    ai:64, dm:68,
    revenue:{"2021":1780,"2022":1960,"2023":1921,"2024":1810},
    customers:{total:420, ent:420, smb:0, con:0, churn:1.8, nps:58},
    sales:{deals:48, deal:37700000, days:280, win:22, pipe:1820},
    web_v:{mo:320000, bounce:56, sess:"2:14", org:70, paid:12, dir:18},
    it:{tot:82, cloud:28, sec:14, soft:24, inf:16},
    svcs:["Audio Codecs","Smart Codecs","HPAMP","CS47 Series","Boosted Amplifiers","Haptics"],
    opps:["EDA AI for chip design","Supply chain AI","Quality inspection automation","R&D simulation","Energy optimization models"],
    stack:["Cadence EDA","Synopsys","MATLAB","SAP","Azure"],
    contacts:[
      {n:"John Carter",   t:"CEO", e:"j.carter@cirrus.com"},
      {n:"Thurman Case",  t:"CFO", e:"t.case@cirrus.com"}
    ],
    news:[
      {d:"2024-11-12", h:"Cirrus Logic reports Apple Voice ID chip wins for 2025 iPhone line"},
      {d:"2024-10-15", h:"New CS47L96 smart codec enables on-device voice AI at record efficiency"}
    ]
  },
  {
    id:"VRBO", ticker:"VRBO", name:"Vrbo / HomeAway (Expedia)", sector:"Travel Technology",
    founded:1995, hq:"Austin, TX", employees:2200, stage:"Subsidiary", web:"vrbo.com",
    desc:"Vacation rental marketplace operating as an Expedia subsidiary. Significant AI opportunity in dynamic pricing, fraud detection, and personalized travel experiences.",
    ai:73, dm:79,
    revenue:{"2021":1800,"2022":2600,"2023":3100,"2024":3400},
    customers:{total:2000000, ent:0, smb:120000, con:1880000, churn:18.4, nps:43},
    sales:{deals:420000, deal:140, days:2, win:62, pipe:58800},
    web_v:{mo:62000000, bounce:44, sess:"7:18", org:52, paid:32, dir:16},
    it:{tot:310, cloud:140, sec:42, soft:88, inf:40},
    svcs:["Vacation Rentals","Host Tools","Property Management","TravelAds","Payments Processing","Guest Protection"],
    opps:["Dynamic pricing optimization","Fraud & chargeback AI","Review summarization","Demand forecasting","Personalized search ranking"],
    stack:["AWS","Spark","Airflow","React","Braze","Snowflake"],
    contacts:[
      {n:"Melanie Fish", t:"GM Vrbo", e:"m.fish@vrbo.com"}
    ],
    news:[
      {d:"2024-11-06", h:"Vrbo AI pricing assistant beta rolls out to 500K hosts"},
      {d:"2024-10-18", h:"Record Q3 bookings as Vrbo GMV surpasses $18B annualized"}
    ]
  },
  {
    id:"KFORCE", ticker:"KFR", name:"Kforce (Austin Office)", sector:"Staffing & Consulting",
    founded:1962, hq:"Tampa, FL (Austin Hub)", employees:3400, stage:"Public", web:"kforce.com",
    desc:"Technology and finance staffing firm with major Austin delivery center. AI strategy consulting represents a direct competitive threat and near-term partnership opportunity.",
    ai:48, dm:56,
    revenue:{"2021":1480,"2022":1680,"2023":1590,"2024":1520},
    customers:{total:4200, ent:2800, smb:1400, con:0, churn:11.2, nps:34},
    sales:{deals:2800, deal:4800, days:52, win:32, pipe:13400},
    web_v:{mo:880000, bounce:61, sess:"2:58", org:42, paid:44, dir:14},
    it:{tot:48, cloud:14, sec:8, soft:18, inf:8},
    svcs:["Technology Staffing","Finance Staffing","Managed Services","Project Consulting","Search & Recruiting"],
    opps:["AI-powered candidate matching","Resume parsing automation","Time-to-fill prediction","Workforce planning AI","Contract risk assessment"],
    stack:["Salesforce","Bullhorn","Office 365","Azure","Power BI"],
    contacts:[
      {n:"Joseph Liberatore", t:"CEO", e:"j.liberatore@kforce.com"}
    ],
    news:[
      {d:"2024-11-02", h:"Kforce launches AI Talent Practice to help clients adopt AI workforce strategies"},
      {d:"2024-09-28", h:"Technology staffing demand recovers 12% QoQ as enterprise AI projects ramp"}
    ]
  }
];

/* ─── CONSTANTS ─────────────────────────────────── */
const SECTOR_COL = {
  "Technology Hardware":  "#00A3E0",
  "HR Technology":        "#86BC25",
  "Social Technology":    "#86EB22",
  "E-Commerce SaaS":      "#63C631",
  "Cloud Hosting / SaaS": "#00A3E0",
  "MarTech / Reviews":    "#86BC25",
  "PropTech":             "#86EB22",
  "Semiconductor":        "#00A3E0",
  "Travel Technology":    "#86BC25",
  "Staffing & Consulting":"#999999"
};

const TABS = ["OVERVIEW","FINANCIALS","CUSTOMERS","SALES","DIGITAL","IT SPEND","AI OPS","CONTACTS"];

/* ─── STATE ─────────────────────────────────────── */
const ST = {
  sel: "DELL",
  tab: "OVERVIEW",
  q:   "",
  filter: "ALL",
  log: [
    "Deloitte Austin Market Intelligence Terminal",
    "Type HELP for available commands.",
    "Ready."
  ]
};

/* ─── UTILITY FUNCTIONS ─────────────────────────── */
const fmt  = n => n >= 1000 ? `$${(n / 1000).toFixed(1)}B` : `$${n}M`;
const fmtN = n => n >= 1000000 ? `${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `${(n / 1000).toFixed(0)}K` : String(n);
const aiC  = s => s >= 75 ? "#86BC25" : s >= 60 ? "#E8A317" : "#DA291C";
const revC = c => {
  const v = Object.values(c.revenue);
  return (((v[v.length - 1] - v[v.length - 2]) / v[v.length - 2]) * 100).toFixed(1);
};
const inits = n => n.split(" ").map(w => w[0]).join("").slice(0, 2);
const cur   = () => COS.find(c => c.id === ST.sel);

/* ─── CLOCK ─────────────────────────────────────── */
setInterval(() => {
  document.getElementById("live-clock").textContent =
    new Date().toLocaleTimeString("en-US", { hour12: false });
}, 1000);

/* ─── SVG GAUGE ─────────────────────────────────── */
function gauge(val, label, color) {
  const r = 30, C = 2 * Math.PI * r, d = (val / 100) * C * 0.75;
  return `<div class="gauge-wrap">
    <svg width="74" height="52" style="overflow:visible">
      <circle cx="37" cy="40" r="${r}" fill="none" stroke="#F0F0F0" stroke-width="5"
        stroke-dasharray="${C * 0.75} ${C * 0.25}"
        stroke-dashoffset="${C * 0.125}"
        transform="rotate(-135 37 40)"/>
      <circle cx="37" cy="40" r="${r}" fill="none" stroke="${color}" stroke-width="5"
        stroke-linecap="round"
        stroke-dasharray="${d} ${C - d + C * 0.25}"
        stroke-dashoffset="${C * 0.125}"
        transform="rotate(-135 37 40)"/>
      <text x="37" y="42" text-anchor="middle"
        fill="${color}" font-size="12" font-weight="700"
        font-family="Open Sans,sans-serif">${val}</text>
    </svg>
    <span class="gauge-lbl">${label}</span>
  </div>`;
}

/* ─── PROGRESS BAR ──────────────────────────────── */
function pb(label, pct, color) {
  return `<div class="pbar-wrap">
    <div class="pbar-head">
      <span class="pbar-lbl">${label}</span>
      <span class="pbar-pct" style="color:${color}">${pct}%</span>
    </div>
    <div class="pbar-track">
      <div class="pbar-fill" style="width:${pct}%;background:${color}"></div>
    </div>
  </div>`;
}

/* ─── RENDER SIDEBAR ────────────────────────────── */
function renderSidebar() {
  const q = ST.q.toLowerCase();
  const list = COS.filter(c => {
    const ms = c.name.toLowerCase().includes(q) ||
               c.sector.toLowerCase().includes(q) ||
               c.id.toLowerCase().includes(q);
    const mf = ST.filter === "ALL" || c.sector === ST.filter;
    return ms && mf;
  });

  document.getElementById("list-count").textContent =
    `${list.length} of ${COS.length} companies`;

  document.getElementById("co-list").innerHTML = list.map(c => {
    const chg = revC(c);
    const pos = parseFloat(chg) >= 0;
    const col = aiC(c.ai);
    const sc  = SECTOR_COL[c.sector] || "#999";
    return `<div class="co-row${c.id === ST.sel ? " sel" : ""}" data-id="${c.id}">
      <div class="co-row-top">
        <span class="co-id">${c.id}</span>
        <span class="co-chg" style="color:${pos ? "#86BC25" : "#DA291C"}">${pos ? "▲" : "▼"} ${Math.abs(chg)}%</span>
      </div>
      <div class="co-fullname">${c.name}</div>
      <div class="co-sector-tag" style="color:${sc}">${c.sector}</div>
      <div class="co-ai-row">
        <span class="co-ai-lbl">AI</span>
        <div class="co-ai-track">
          <div class="co-ai-fill" style="width:${c.ai}%;background:${col}"></div>
        </div>
        <span class="co-ai-num" style="color:${col}">${c.ai}</span>
      </div>
    </div>`;
  }).join("");

  document.querySelectorAll(".co-row").forEach(el =>
    el.addEventListener("click", () => {
      ST.sel = el.dataset.id;
      ST.tab = "OVERVIEW";
      render();
    })
  );
}

/* ─── RENDER COMPANY HEADER ─────────────────────── */
function renderHeader(c) {
  const chg = revC(c);
  const pos = parseFloat(chg) >= 0;
  const rv  = Object.values(c.revenue);
  const rm  = Math.max(...rv);
  const re  = Object.entries(c.revenue);

  const stageSt = c.stage === "Public"
    ? "background:rgba(134,188,37,0.1);border:1px solid rgba(134,188,37,0.3);color:#4a6e0a"
    : c.stage === "Private"
    ? "background:rgba(232,163,23,0.1);border:1px solid rgba(232,163,23,0.3);color:#8a5800"
    : "background:rgba(0,163,224,0.1);border:1px solid rgba(0,163,224,0.3);color:#005587";

  document.getElementById("co-header").innerHTML = `
    <div class="hdr-row">
      <div class="hdr-info">
        <div class="hdr-name-row">
          <span class="hdr-name">${c.name}</span>
          <span class="hdr-ticker">${c.ticker}</span>
          <span class="hdr-stage" style="${stageSt}">${c.stage}</span>
        </div>
        <div class="hdr-desc">${c.desc}</div>
        <div class="hdr-meta">
          <span>📍 ${c.hq}</span>
          <span>👥 ${fmtN(c.employees)} employees</span>
          <span>🌐 ${c.web}</span>
          <span>📅 Est. ${c.founded}</span>
        </div>
      </div>
      <div class="kpi-strip">
        ${[
          ["REVENUE",      fmt(rv.slice(-1)[0]), `${pos ? "+" : ""}${chg}% YoY`,       pos ? "#86BC25" : "#DA291C", ""],
          ["CUSTOMERS",    fmtN(c.customers.total), `NPS ${c.customers.nps}`,           "#00A3E0", ""],
          ["IT SPEND",     fmt(c.it.tot), "Annual",                                     "#E8A317", ""],
          ["AI READINESS", String(c.ai), "/ 100",                                       aiC(c.ai),
            `<div class="kpi-bar"><div class="kpi-bar-fill" style="width:${c.ai}%;background:${aiC(c.ai)}"></div></div>`]
        ].map(([l, v, s, col, extra]) => `
          <div class="kpi-card">
            <div class="kpi-lbl">${l}</div>
            <div class="kpi-num" style="${l === "AI READINESS" ? "color:" + col : ""}">${v}</div>
            <div class="kpi-sub" style="color:${col}">${s}</div>
            ${extra}
          </div>`).join("")}
      </div>
    </div>`;
}

/* ─── RENDER TABS ───────────────────────────────── */
function renderTabs() {
  document.getElementById("tab-bar").innerHTML = TABS.map(t =>
    `<button class="tab${t === ST.tab ? " active" : ""}" data-t="${t}">${t}</button>`
  ).join("");

  document.querySelectorAll(".tab").forEach(b =>
    b.addEventListener("click", () => {
      ST.tab = b.dataset.t;
      renderContent(cur());
      updateStatus();
    })
  );
}

/* ─── RENDER TAB CONTENT ────────────────────────── */
function renderContent(c) {
  const el  = document.getElementById("content");
  const chg = revC(c);
  const pos = parseFloat(chg) >= 0;
  const rv  = Object.values(c.revenue);
  const re  = Object.entries(c.revenue);
  const rm  = Math.max(...rv);

  /* ── OVERVIEW ── */
  if (ST.tab === "OVERVIEW") {
    el.innerHTML = `<div class="g3">
      <div class="card accent s2">
        <div class="card-title">Revenue Trend — USD Millions</div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end">
          <div>
            <div style="font-size:34px;font-weight:700;color:#1a1a1a;line-height:1">${fmt(rv.slice(-1)[0])}</div>
            <div style="font-size:12px;font-weight:700;margin-top:5px;color:${pos ? "#86BC25" : "#DA291C"}">${pos ? "▲" : "▼"} ${Math.abs(chg)}% year-over-year</div>
          </div>
          <div class="rev-bars">
            ${re.map(([yr, v], i) => `
              <div class="rb-col">
                <div class="rb-fill" style="height:${(v / rm) * 52}px;background:${i === re.length - 1 ? "#86BC25" : "#D8EDB0"}"></div>
                <span class="rb-yr">${yr.slice(2)}</span>
              </div>`).join("")}
          </div>
        </div>
        <div style="display:flex;gap:24px;margin-top:14px;padding-top:14px;border-top:1px solid #F0F0F0">
          ${re.map(([yr, v]) => `
            <div>
              <div style="font-size:9px;color:#BDBDBD;font-weight:700;margin-bottom:3px">${yr}</div>
              <div style="font-size:13px;font-weight:700;color:#282728">${fmt(v)}</div>
            </div>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-title">AI & Digital Scores</div>
        <div style="display:flex;justify-content:space-around;margin-top:10px">
          ${gauge(c.ai, "AI Ready", aiC(c.ai))}
          ${gauge(c.dm, "Digital",  "#00A3E0")}
        </div>
      </div>

      <div class="card">
        <div class="card-title">Services Offered</div>
        ${c.svcs.map(s => `<span class="tag tag-gray">${s}</span>`).join("")}
      </div>

      <div class="card">
        <div class="card-title">Technology Stack</div>
        ${c.stack.map(t => `<span class="tag tag-blue">${t}</span>`).join("")}
      </div>

      <div class="card">
        <div class="card-title">Company Snapshot</div>
        ${[["Sector",         c.sector],
           ["Employees",      fmtN(c.employees)],
           ["Founded",        c.founded],
           ["Total Customers",fmtN(c.customers.total)],
           ["Annual Churn",   c.customers.churn + "%"],
           ["NPS Score",      c.customers.nps],
           ["Website",        c.web]]
          .map(([l, v]) => `
            <div class="srow">
              <span class="srow-lbl">${l}</span>
              <span class="srow-val">${v}</span>
            </div>`).join("")}
      </div>

      <div class="card s3">
        <div class="card-title">Recent News & Market Intelligence</div>
        ${c.news.map(n => `
          <div class="news-row">
            <span class="news-dt">${n.d}</span>
            <span class="news-txt">${n.h}</span>
          </div>`).join("")}
      </div>
    </div>`;

  /* ── FINANCIALS ── */
  } else if (ST.tab === "FINANCIALS") {
    const cagr = ((Math.pow(rv[rv.length - 1] / rv[0], 1 / 3) - 1) * 100).toFixed(1);
    el.innerHTML = `<div class="g2">
      <div class="card accent s2">
        <div class="card-title">Annual Revenue — USD Millions</div>
        <div class="fb-wrap">
          ${re.map(([yr, v], i, a) => {
            const p   = a[i - 1]?.[1];
            const c2  = p ? ((v - p) / p * 100).toFixed(1) : null;
            return `<div class="fb-col">
              <div class="fb-chg" style="color:${c2 ? (parseFloat(c2) >= 0 ? "#86BC25" : "#DA291C") : "transparent"}">${c2 ? (parseFloat(c2) >= 0 ? "+" : "") + c2 + "%" : ""}</div>
              <div class="fb-bar">
                <div class="fb-inner" style="height:${(v / rm) * 90}px;background:${i === a.length - 1 ? "#86BC25" : "#D8EDB0"}"></div>
              </div>
              <div class="fb-val">${fmt(v)}</div>
              <div class="fb-yr">${yr}</div>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-title">Revenue Mix (Est.)</div>
        ${[["Core Product/Service", 68, "#86BC25"],
           ["Professional Services",16, "#00A3E0"],
           ["Subscription/SaaS",    10, "#86EB22"],
           ["Other",                 6, "#CCC"]]
          .map(([l, p, col]) => pb(l, p, col)).join("")}
      </div>

      <div class="card">
        <div class="card-title">Growth Indicators</div>
        ${[["YoY Revenue Growth",  chg + "%",                          pos ? "#86BC25" : "#DA291C"],
           ["3-Year CAGR (Est.)",  cagr + "%",                         "#00A3E0"],
           ["Revenue / Employee",  fmt(Math.round(rv.slice(-1)[0] / c.employees)), "#E8A317"],
           ["Company Stage",       c.stage,                            "#282728"]]
          .map(([l, v, col]) => `
            <div class="srow">
              <span class="srow-lbl">${l}</span>
              <span style="font-size:15px;font-weight:700;color:${col}">${v}</span>
            </div>`).join("")}
      </div>
    </div>`;

  /* ── CUSTOMERS ── */
  } else if (ST.tab === "CUSTOMERS") {
    el.innerHTML = `<div class="g3">
      <div class="card">
        <div class="card-title">Customer Base</div>
        ${[["Total",      fmtN(c.customers.total), "#1a1a1a"],
           ["Enterprise", fmtN(c.customers.ent),   "#86BC25"],
           ["SMB",        fmtN(c.customers.smb),   "#00A3E0"],
           ["Consumer",   fmtN(c.customers.con),   "#999"]]
          .map(([l, v, col]) => `
            <div class="srow">
              <span class="srow-lbl">${l}</span>
              <span style="font-size:16px;font-weight:700;color:${col}">${v}</span>
            </div>`).join("")}
      </div>

      <div class="card">
        <div class="card-title">Retention & Loyalty</div>
        <div style="display:flex;justify-content:space-around;padding:10px 0">
          ${gauge(Math.round(100 - c.customers.churn), "Retention", "#86BC25")}
          ${gauge(Math.min(100, c.customers.nps),       "NPS",       "#00A3E0")}
        </div>
        <div class="srow">
          <span class="srow-lbl">Annual Churn Rate</span>
          <span style="font-size:15px;font-weight:700;color:${c.customers.churn > 10 ? "#DA291C" : "#86BC25"}">${c.customers.churn}%</span>
        </div>
        <div class="srow">
          <span class="srow-lbl">Net Promoter Score</span>
          <span style="font-size:15px;font-weight:700;color:${c.customers.nps > 45 ? "#86BC25" : c.customers.nps > 30 ? "#E8A317" : "#DA291C"}">${c.customers.nps}</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Customer Mix</div>
        ${[["Enterprise", c.customers.ent, "#86BC25"],
           ["SMB",        c.customers.smb, "#00A3E0"],
           ["Consumer",   c.customers.con, "#86EB22"]]
          .filter(([, v]) => v > 0)
          .map(([l, v, col]) => pb(l, Math.round((v / c.customers.total) * 100), col)).join("")}
      </div>

      <div class="card s3">
        <div class="card-title">AI Consulting Implications — Customer Angle</div>
        <div class="g3">
          ${[{
              ttl: "Churn Risk",
              body: c.customers.churn > 15
                ? "HIGH — AI retention programs could significantly reduce revenue leakage. Predictive churn models and personalized outreach automation are priority opportunities."
                : "MODERATE — Current retention is solid. AI segmentation and lifecycle automation could improve LTV 15–25%.",
              col: c.customers.churn > 15 ? "#DA291C" : "#E8A317"
            },{
              ttl: "NPS Leverage",
              body: `Score of ${c.customers.nps} indicates ${c.customers.nps > 45 ? "strong advocacy that AI referral programs could amplify." : "room for improvement via AI-driven CX personalization and proactive issue resolution."}`,
              col: "#00A3E0"
            },{
              ttl: "Segment Strategy",
              body: c.customers.ent > 0 && c.customers.smb > 0
                ? "Mixed B2B segments require different AI plays: enterprise needs workflow automation; SMB needs turnkey AI tools with minimal configuration."
                : "Concentrated segment creates focused AI opportunity with consistent data patterns.",
              col: "#86BC25"
            }]
            .map(i => `
              <div class="insight" style="border-left-color:${i.col}">
                <div class="insight-ttl" style="color:${i.col}">${i.ttl}</div>
                <div class="insight-body">${i.body}</div>
              </div>`).join("")}
        </div>
      </div>
    </div>`;

  /* ── SALES ── */
  } else if (ST.tab === "SALES") {
    el.innerHTML = `<div class="g3">
      ${[["TOTAL DEALS",    fmtN(c.sales.deals),                                       "Annual closed-won",  "#86BC25"],
         ["AVG DEAL SIZE",  "$" + fmtN(c.sales.deal),                                  "Per transaction",    "#00A3E0"],
         ["SALES CYCLE",    c.sales.days + "d",                                         "Avg days to close",  "#E8A317"],
         ["WIN RATE",       c.sales.win + "%",                                           "Qualified pipeline", c.sales.win > 35 ? "#86BC25" : "#E8A317"],
         ["PIPELINE",       fmt(c.sales.pipe),                                           "Active (est.)",      "#00A3E0"],
         ["IMPLIED ARR",    fmt(Math.round(c.sales.deals * c.sales.deal / 1000000)),     "Calculated",         "#86EB22"]]
        .map(([l, v, s, col]) => `
          <div class="card" style="text-align:center;border-top:3px solid ${col}">
            <div class="card-title">${l}</div>
            <div style="font-size:28px;font-weight:700;color:${col};margin:10px 0;line-height:1">${v}</div>
            <div style="font-size:10px;color:#999;font-weight:600">${s}</div>
          </div>`).join("")}

      <div class="card s3">
        <div class="card-title">Sales Intelligence — AI Consulting Entry Points</div>
        <div class="g2">
          ${[["Cycle Length",
              c.sales.days > 60
                ? `${c.sales.days}-day cycle indicates complex enterprise sales that would benefit from AI-powered deal intelligence, CRM automation, and next-best-action recommendations.`
                : `Short ${c.sales.days}-day cycle suggests high-volume transactional sales. AI value lies in volume optimization, automated follow-up, and conversion rate improvement.`],
             ["Win Rate Opportunity",
              `${c.sales.win}% win rate presents a clear AI consulting entry point. Competitive intelligence tools, proposal automation, and personalized pitch generation typically improve close rates by 8–15 percentage points.`],
             ["Deal Size Dynamics",
              `Average deal of $${fmtN(c.sales.deal)} ${c.sales.deal > 10000 ? "warrants AI-assisted account planning and relationship intelligence." : "at scale benefits from AI-powered self-serve tools and dynamic pricing."}`],
             ["Pipeline Velocity",
              `${fmt(c.sales.pipe)} in active pipeline across ${fmtN(c.sales.deals)} annual deals. Forecasting AI and pipeline health scoring represent near-term, measurable consulting engagements.`]]
            .map(([l, body]) => `
              <div class="insight">
                <div class="insight-ttl" style="color:#86BC25">${l}</div>
                <div class="insight-body">${body}</div>
              </div>`).join("")}
        </div>
      </div>
    </div>`;

  /* ── DIGITAL ── */
  } else if (ST.tab === "DIGITAL") {
    el.innerHTML = `<div class="g3">
      <div class="card accent s2">
        <div class="card-title">Website Traffic — Monthly Estimated</div>
        <div style="display:flex;gap:28px;align-items:center">
          <div>
            <div style="font-size:36px;font-weight:700;color:#1a1a1a;line-height:1">${fmtN(c.web_v.mo)}</div>
            <div style="font-size:11px;color:#999;margin-top:4px;font-weight:600">Monthly Unique Visitors</div>
          </div>
          <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${[["Bounce Rate", c.web_v.bounce + "%", c.web_v.bounce > 55 ? "#DA291C" : "#86BC25"],
               ["Avg Session", c.web_v.sess,          "#00A3E0"],
               ["Organic",     c.web_v.org + "%",     "#86BC25"],
               ["Paid",        c.web_v.paid + "%",    "#E8A317"]]
              .map(([l, v, col]) => `
                <div style="background:#FAFAFA;border:1px solid #EBEBEB;border-radius:2px;padding:10px">
                  <div style="font-size:9px;color:#BDBDBD;font-weight:700;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.1em">${l}</div>
                  <div style="font-size:18px;font-weight:700;color:${col}">${v}</div>
                </div>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Traffic Source Mix</div>
        ${[["Organic Search", c.web_v.org,                                                    "#86BC25"],
           ["Paid / SEM",     c.web_v.paid,                                                   "#E8A317"],
           ["Direct",         c.web_v.dir,                                                    "#00A3E0"],
           ["Referral",       100 - c.web_v.org - c.web_v.paid - c.web_v.dir,                 "#86EB22"]]
          .filter(([, p]) => p > 0)
          .map(([l, p, col]) => pb(l, p, col)).join("")}
      </div>

      <div class="card s3">
        <div class="card-title">Digital Maturity by Domain — AI Consulting Angle</div>
        <div class="g4">
          ${[["SEO / Content AI",  Math.round(c.dm * 0.90), "AI content generation, keyword clustering, SERP optimization"],
             ["Paid Media AI",     Math.round(c.dm * 0.85), "Bid optimization, audience modeling, creative testing automation"],
             ["Personalization",   Math.round(c.dm * 0.70), "Real-time segmentation, dynamic content, recommendation engines"],
             ["Analytics / BI",   Math.round(c.dm * 0.95), "Predictive analytics, automated reporting, anomaly detection"]]
            .map(([area, score, note]) => `
              <div class="insight" style="border-left-color:${aiC(score)}">
                <div class="insight-ttl" style="color:${aiC(score)}">${area}</div>
                <div style="display:flex;align-items:center;gap:8px;margin:8px 0">
                  <div style="flex:1;height:5px;background:#F0F0F0;border-radius:3px;overflow:hidden">
                    <div style="width:${score}%;height:100%;background:${aiC(score)};border-radius:3px"></div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:${aiC(score)}">${score}</span>
                </div>
                <div class="insight-body">${note}</div>
              </div>`).join("")}
        </div>
      </div>
    </div>`;

  /* ── IT SPEND ── */
  } else if (ST.tab === "IT SPEND") {
    el.innerHTML = `<div class="g3">
      <div class="card" style="text-align:center;border-top:3px solid #E8A317">
        <div class="card-title">Total Annual IT Spend</div>
        <div style="font-size:46px;font-weight:700;color:#E8A317;margin:18px 0;line-height:1">${fmt(c.it.tot)}</div>
        <div style="font-size:11px;color:#999;font-weight:600">Estimated annual technology investment</div>
        <div style="font-size:15px;font-weight:700;color:#555;margin-top:12px">${((c.it.tot / rv.slice(-1)[0]) * 100).toFixed(1)}% of revenue</div>
      </div>

      <div class="card s2">
        <div class="card-title">IT Budget Breakdown</div>
        <div class="g2">
          ${[["🖥 Infrastructure", c.it.inf,  "#999999"],
             ["☁️ Cloud",          c.it.cloud, "#00A3E0"],
             ["📦 Software/SaaS",  c.it.soft,  "#86BC25"],
             ["🔒 Security",       c.it.sec,   "#DA291C"]]
            .map(([label, val, color]) => `
              <div class="spend-card" style="border-top:3px solid ${color}">
                <div class="spend-head">
                  <span class="spend-name">${label}</span>
                  <span class="spend-val" style="color:${color}">${fmt(val)}</span>
                </div>
                <div class="pbar-track">
                  <div class="pbar-fill" style="width:${(val / c.it.tot) * 100}%;background:${color}"></div>
                </div>
                <div class="spend-pct">${((val / c.it.tot) * 100).toFixed(0)}% of IT budget</div>
              </div>`).join("")}
        </div>
      </div>

      <div class="card s3">
        <div class="card-title">AI Spend Opportunity Analysis — Where Budget Could Shift</div>
        <div class="g3">
          ${[["Cloud AI Services",      fmt(Math.round(c.it.cloud * 0.35)), "35% of cloud spend could migrate to AI/ML services (SageMaker, Azure AI, Vertex). High-ROI conversation starter for cloud AI strategy.", "#00A3E0"],
             ["Software Modernization", fmt(Math.round(c.it.soft  * 0.28)), "28% of SaaS spend on outdated tooling is replaceable with AI-native alternatives — GenAI workflow tools, copilots, and AI-augmented platforms.", "#86BC25"],
             ["Security AI Layer",      fmt(Math.round(c.it.sec   * 0.40)), "40% of security budget could shift to AI-driven threat detection, automated response, and behavioral analytics platforms.", "#DA291C"]]
            .map(([lbl, opp, rat, col]) => `
              <div class="insight" style="border-left-color:${col}">
                <div class="insight-ttl" style="color:${col}">${lbl}</div>
                <div style="font-size:26px;font-weight:700;color:#1a1a1a;margin:8px 0 10px;line-height:1">${opp}</div>
                <div class="insight-body">${rat}</div>
              </div>`).join("")}
        </div>
      </div>
    </div>`;

  /* ── AI OPS ── */
  } else if (ST.tab === "AI OPS") {
    const scores = c.opps.map((o, i) => {
      const s = (i * 7 + c.ai) % 40;
      return { o, f: 55 + s % 35, im: 60 + ((s * 3) % 35), u: 45 + ((s * 5) % 45) };
    });

    el.innerHTML = `<div class="g2">
      <div class="card accent s2">
        <div class="card-title">AI Opportunity Scoring Matrix</div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">
          ${scores.map(({ o, f, im, u }) => {
            const tot = Math.round((f + im + u) / 3);
            const tc  = aiC(tot);
            return `<div class="opp-card" style="border-top-color:${tc}">
              <div class="opp-name">${o}</div>
              <div class="opp-score-num" style="color:${tc}">${tot}</div>
              <div class="opp-score-sub">Score /100</div>
              <div style="margin-top:8px">
                ${[["Feasibility", f], ["Impact", im], ["Urgency", u]].map(([l, v]) => `
                  <div class="osp-row">
                    <div class="osp-head">
                      <span class="osp-lbl">${l}</span>
                      <span class="osp-val">${v}</span>
                    </div>
                    <div class="osp-track">
                      <div class="osp-fill" style="width:${v}%"></div>
                    </div>
                  </div>`).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-title">Recommended Engagement Path</div>
        ${[{ ph:"Phase 1 · 30 days",    ttl:"AI Readiness Assessment", body:"Audit current tech stack, data infrastructure, and AI maturity. Identify quick wins and map to measurable business value.", col:"#86BC25" },
           { ph:"Phase 2 · 60–90 days", ttl:"Pilot Implementation",    body:"Deploy 1–2 high-scoring AI use cases with clear KPIs. Build internal champion network and demonstrate early ROI.",  col:"#00A3E0" },
           { ph:"Phase 3 · 6–12 months",ttl:"Scale & Transform",       body:"Expand pilots enterprise-wide. Build AI governance framework and Center of Excellence with Deloitte support.",        col:"#86EB22" }]
          .map(p => `
            <div class="phase" style="border-left-color:${p.col}">
              <div class="phase-lbl">${p.ph}</div>
              <div class="phase-ttl" style="color:${p.col}">${p.ttl}</div>
              <div class="phase-body">${p.body}</div>
            </div>`).join("")}
      </div>

      <div class="card">
        <div class="card-title">Value Proposition</div>
        <div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid #F0F0F0">
          <div style="font-size:9px;font-weight:700;color:#BDBDBD;text-transform:uppercase;letter-spacing:0.14em;margin-bottom:5px">Est. Annual AI Value Unlock</div>
          <div style="font-size:34px;font-weight:700;color:#86BC25;line-height:1">${fmt(Math.round(rv.slice(-1)[0] * 0.08))}</div>
          <div style="font-size:10px;color:#999;font-weight:600;margin-top:3px">8% revenue impact benchmark</div>
        </div>
        <div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid #F0F0F0">
          <div style="font-size:9px;font-weight:700;color:#BDBDBD;text-transform:uppercase;letter-spacing:0.14em;margin-bottom:5px">Consulting Engagement Range</div>
          <div style="font-size:20px;font-weight:700;color:#00A3E0">${fmt(Math.round(c.it.tot * 0.05))} – ${fmt(Math.round(c.it.tot * 0.15))}</div>
          <div style="font-size:10px;color:#999;font-weight:600;margin-top:3px">5–15% of IT spend</div>
        </div>
        <div>
          <div style="font-size:9px;font-weight:700;color:#BDBDBD;text-transform:uppercase;letter-spacing:0.14em;margin-bottom:8px">Priority Contact</div>
          ${c.contacts.slice(0, 1).map(ct => `
            <div style="background:#F7FAF0;border:1px solid rgba(134,188,37,0.25);border-left:4px solid #86BC25;border-radius:2px;padding:10px">
              <div style="font-size:13px;font-weight:700;color:#1a1a1a">${ct.n}</div>
              <div style="font-size:11px;color:#666;margin:2px 0">${ct.t}</div>
              <div style="font-size:11px;color:#86BC25;font-weight:600">${ct.e}</div>
            </div>`).join("")}
        </div>
      </div>
    </div>`;

  /* ── CONTACTS ── */
  } else if (ST.tab === "CONTACTS") {
    el.innerHTML = `<div class="g3">
      ${c.contacts.map(ct => `
        <div class="card accent">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
            <div class="contact-av">${inits(ct.n)}</div>
            <div>
              <div class="contact-name">${ct.n}</div>
              <div class="contact-role">${ct.t}</div>
            </div>
          </div>
          <div class="srow">
            <span class="srow-lbl">Email</span>
            <span style="font-size:11px;color:#86BC25;font-weight:600">${ct.e}</span>
          </div>
          <div class="srow">
            <span class="srow-lbl">Company</span>
            <span class="srow-val">${c.name}</span>
          </div>
          <div style="margin-top:12px">
            <div style="font-size:9px;font-weight:700;color:#BDBDBD;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:7px">Outreach Strategy</div>
            <div class="insight-body">${
              ct.t.includes("CEO") || ct.t.includes("President")
                ? "C-Suite executive. Lead with business value and competitive differentiation. Reference industry peers. Position Deloitte AI strategy as a board-level priority."
                : ct.t.includes("CFO")
                ? "Finance-focused executive. Lead with ROI, cost reduction, and risk mitigation. Quantify the value unlock using this dashboard's metrics."
                : "Operational leader. Focus on workflow efficiency, team productivity, and measurable impact on their specific domain."
            }</div>
          </div>
        </div>`).join("")}

      <div class="card s3">
        <div class="card-title">Engagement Intelligence — Talking Points & Objection Handlers</div>
        <div class="g2">
          <div>
            <div style="font-size:10px;font-weight:700;color:#86BC25;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px">▶ Talking Points</div>
            ${[`${c.name}'s AI readiness score of ${c.ai}/100 suggests ${c.ai > 70 ? "they are primed for advanced AI deployment — Deloitte can accelerate the roadmap" : "significant foundational work ahead — an ideal entry point for a phased Deloitte engagement"}.`,
               `Revenue ${pos ? "growth" : "decline"} of ${Math.abs(chg)}% YoY creates ${pos ? "expansion budget" : "cost reduction urgency"} that AI investment directly addresses.`,
               `With ${fmt(c.it.tot)} in annual IT spend, a Deloitte AI consulting engagement aligns naturally at ${fmt(Math.round(c.it.tot * 0.05))}–${fmt(Math.round(c.it.tot * 0.15))}.`,
               `${c.opps[0]} and ${c.opps[1]} are highest-scoring near-term opportunities to anchor the initial client conversation.`]
              .map((p, i) => `
                <div style="display:flex;gap:10px;margin-bottom:10px">
                  <span style="color:#86BC25;font-size:11px;font-weight:700;flex-shrink:0;min-width:18px">${i + 1}.</span>
                  <span class="insight-body">${p}</span>
                </div>`).join("")}
          </div>
          <div>
            <div style="font-size:10px;font-weight:700;color:#DA291C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px">⚡ Objection Handlers</div>
            ${[{ ob: '"We already have an AI strategy"',
                 rs: `Ask to review it. ${c.ai < 70 ? "Their " + c.ai + "/100 readiness score suggests execution gaps that Deloitte can close." : "Offer to benchmark it against Deloitte's global AI maturity framework."}` },
               { ob: '"The budget isn\'t there"',
                 rs: `Frame as ROI: estimated ${fmt(Math.round(rv.slice(-1)[0] * 0.08))} annual value unlock at an 8% revenue impact benchmark. The investment pays for itself.` },
               { ob: '"Our tech team handles this"',
                 rs: `Internal teams lack cross-industry pattern recognition. Ask specifically about their ${c.opps[0].toLowerCase()} maturity — that's typically where gaps emerge.` }]
              .map(o => `
                <div style="margin-bottom:14px">
                  <div style="font-size:11px;color:#DA291C;font-weight:700;margin-bottom:5px">${o.ob}</div>
                  <div class="insight-body" style="padding-left:12px;border-left:3px solid #FFE8E8">${o.rs}</div>
                </div>`).join("")}
          </div>
        </div>
      </div>
    </div>`;
  }
}

/* ─── UPDATE STATUS BAR ─────────────────────────── */
function updateStatus() {
  const c = cur();
  if (!c) return;
  document.getElementById("sb-co").textContent  = c.name;
  document.getElementById("sb-sec").textContent = "Sector: " + c.sector;
  document.getElementById("sb-ai").textContent  = "AI Readiness: " + c.ai + "/100";
  document.getElementById("sb-rev").textContent = "Rev: " + fmt(Object.values(c.revenue).slice(-1)[0]);
  document.getElementById("sb-emp").textContent = "Employees: " + fmtN(c.employees);
  document.getElementById("sb-tab").textContent = ST.tab;
}

/* ─── CMD TERMINAL ──────────────────────────────── */
function addLog(line) {
  ST.log.push(line);
  document.getElementById("cmd-log").textContent = ST.log.slice(-5).join("\n");
}

document.getElementById("cmd-btn").addEventListener("click", () => {
  const panel = document.getElementById("cmd-panel");
  const btn   = document.getElementById("cmd-btn");
  panel.classList.toggle("open");
  btn.classList.toggle("active");
  if (panel.classList.contains("open")) {
    document.getElementById("cmd-log").textContent = ST.log.slice(-5).join("\n");
    document.getElementById("cmd-input").focus();
  }
});

document.getElementById("cmd-input").addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const raw = e.target.value.trim();
  const val = raw.toUpperCase();
  addLog("› " + raw);

  if (val === "HELP") {
    addLog("Commands: HELP | LIST | <COMPANY ID> | CLEAR");
  } else if (val === "LIST") {
    addLog(COS.map(c => c.id.padEnd(14) + c.name).join("\n"));
  } else if (val === "CLEAR") {
    ST.log = ["Terminal cleared."];
    document.getElementById("cmd-log").textContent = "Terminal cleared.";
  } else if (COS.find(c => c.id === val)) {
    ST.sel = val;
    ST.tab = "OVERVIEW";
    addLog("Loaded: " + COS.find(c => c.id === val).name);
    render();
  } else {
    addLog("Unknown command: " + raw + ". Type HELP.");
  }
  e.target.value = "";
});

/* ─── SEARCH ────────────────────────────────────── */
document.getElementById("sidebar-search").addEventListener("input", e => {
  ST.q = e.target.value;
  renderSidebar();
});

/* ─── SECTOR FILTER ─────────────────────────────── */
document.getElementById("sidebar").querySelector(".sidebar-filters")
  .addEventListener("click", e => {
    if (!e.target.classList.contains("f-btn")) return;
    document.querySelectorAll(".f-btn").forEach(b => b.classList.remove("on"));
    e.target.classList.add("on");
    ST.filter = e.target.dataset.s;
    renderSidebar();
  });

/* ─── MAIN RENDER ───────────────────────────────── */
function render() {
  const c = cur();
  if (!c) return;
  renderSidebar();
  renderHeader(c);
  renderTabs();
  renderContent(c);
  updateStatus();
}

/* ─── INIT ──────────────────────────────────────── */
render();
