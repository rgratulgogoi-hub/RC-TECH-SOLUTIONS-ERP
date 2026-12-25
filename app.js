const modules=[
['Dashboard','⌂','Overview of business performance and daily operations','Workspace'],
['GST & Non-GST Billing','▤','Create and track GST and non-GST invoices','Finance'],
['Service Management','⚙','Service requests, jobsheets and repair workflow','Operations'],
['Technician Job Assignment','♧','Assign jobs and monitor technician workload','Operations'],
['AMC Management','▣','Annual maintenance contracts and renewals','Operations'],
['Inventory Management','▦','Parts, stock levels, transfers and adjustments','Supply Chain'],
['Purchase & Sales','⇄','Purchase orders, supplier bills and sales','Supply Chain'],
['Customer CRM','♙','Customer profiles, contacts and service history','Customer'],
['Customer Feedback & Ratings','☆','Customer satisfaction and service feedback','Customer'],
['HR & Payroll','♧','Employee records, attendance and payroll','People'],
['Accounting','₹','Receipts, payments, ledgers and expenses','Finance'],
['Warranty Management','◈','Warranty claims, coverage and part tracking','Operations'],
['Asset Management','▤','Company assets, allocation and maintenance','Administration'],
['Reports & Analytics','▥','Operational, financial and performance reports','Insights'],
['Admin & User Management','⚑','Roles, permissions and user access','Administration'],
['Multi-Branch Management','⌖','Branches, service areas and branch performance','Administration']
];
const jobs=[
{ref:'RC-AC-2612-041',customer:'Aparna Das',product:'Whirlpool 7 kg Top Load',type:'Washing Machine',engineer:'Anupam Borah',date:'25 Dec 2026',status:'In Progress'},
{ref:'RC-AC-2612-040',customer:'Rahul Sharma',product:'Whirlpool 265 L Refrigerator',type:'Refrigerator',engineer:'Jyotish Das',date:'25 Dec 2026',status:'Assigned'},
{ref:'RC-AC-2612-039',customer:'Madhuri Kalita',product:'Split AC 1.5 Ton',type:'Air Conditioner',engineer:'Anupam Borah',date:'24 Dec 2026',status:'Pending'},
{ref:'RC-AC-2612-038',customer:'Pranab Saikia',product:'Whirlpool 8 kg Front Load',type:'Washing Machine',engineer:'Dipak Nath',date:'24 Dec 2026',status:'Completed'},
{ref:'RC-AC-2612-037',customer:'Nayan Das',product:'Double Door Refrigerator',type:'Refrigerator',engineer:'Jyotish Das',date:'23 Dec 2026',status:'Completed'}];
const customers=[['CUS-001','Aparna Das','98765 43210','Guwahati','12'],['CUS-002','Rahul Sharma','98640 12345','Maligaon','5'],['CUS-003','Madhuri Kalita','97060 45678','Adabari','8'],['CUS-004','Pranab Saikia','94350 11223','Jalukbari','3']];
const invoices=[['INV-26-1208','Aparna Das','₹4,250','GST','25 Dec 2026','Pending'],['INV-26-1207','Rahul Sharma','₹1,800','Non-GST','24 Dec 2026','Paid'],['INV-26-1206','Madhuri Kalita','₹6,500','GST','23 Dec 2026','Paid'],['INV-26-1205','Pranab Saikia','₹950','Non-GST','22 Dec 2026','Overdue']];
const stock=[['W10850282','Washer Control PCB','Electronics','4','2','₹3,850'],['W11307244','Drain Pump','Washing Machine','12','5','₹1,250'],['WPW10348269','Water Inlet Valve','Washing Machine','18','5','₹680'],['AC-CAP-45','45 µF Capacitor','AC Parts','7','3','₹420']];
const data={
'Service Management':{headers:['Job ID','Customer','Product','Engineer','Date','Status'],rows:jobs.map(j=>[j.ref,j.customer,j.product,j.engineer,j.date,j.status])},
'Technician Job Assignment':{headers:['Job ID','Customer','Service Type','Assigned Engineer','Date','Status'],rows:jobs.map(j=>[j.ref,j.customer,j.type,j.engineer,j.date,j.status])},
'Customer CRM':{headers:['Customer ID','Customer Name','Phone','Location','Service Jobs'],rows:customers},
'GST & Non-GST Billing':{headers:['Invoice No.','Customer','Amount','Type','Invoice Date','Payment Status'],rows:invoices},
'Inventory Management':{headers:['Part Code','Part Description','Category','Available Qty','Reorder Level','Unit Cost'],rows:stock},
'AMC Management':{headers:['AMC ID','Customer','Plan','Start Date','Renewal Date','Status'],rows:[['AMC-0261','Aparna Das','Comprehensive','01 Jan 2026','31 Dec 2026','Active'],['AMC-0262','Rahul Sharma','Standard','15 Feb 2026','14 Feb 2027','Active'],['AMC-0263','Madhuri Kalita','Basic','01 Mar 2025','28 Feb 2026','Renewal Due']]},
'Purchase & Sales':{headers:['Reference','Party','Document','Amount','Date','Status'],rows:[['PO-26081','North East Spares','Purchase Order','₹18,500','24 Dec 2026','Pending'],['SO-26042','Aparna Das','Sales Order','₹4,250','25 Dec 2026','Completed'],['PO-26080','CoolTech Distributors','Purchase Order','₹9,800','22 Dec 2026','Received']]},
'Customer Feedback & Ratings':{headers:['Customer','Job ID','Rating','Feedback','Date'],rows:[['Pranab Saikia','RC-AC-2612-038','★★★★★','Technician was helpful','24 Dec 2026'],['Rahul Sharma','RC-AC-2612-040','★★★★☆','Good response','25 Dec 2026']]},
'HR & Payroll':{headers:['Employee ID','Employee Name','Role','Branch','Attendance'],rows:[['EMP-001','Anupam Borah','Service Engineer','Guwahati','Present'],['EMP-002','Jyotish Das','Service Engineer','Guwahati','Present'],['EMP-003','Dipak Nath','Service Engineer','Guwahati','On Leave']]},
'Accounting':{headers:['Date','Transaction','Ledger','Amount','Type','Status'],rows:[['25 Dec 2026','Customer collection','Service Revenue','₹4,250','Credit','Recorded'],['24 Dec 2026','Spare purchase','Parts Expense','₹9,800','Debit','Recorded'],['23 Dec 2026','Office electricity','Utilities','₹2,100','Debit','Pending']]},
'Warranty Management':{headers:['Claim ID','Customer','Product','Warranty Type','Expiry','Status'],rows:[['WAR-0261','Aparna Das','Washing Machine','Manufacturer','12 Aug 2027','Active'],['WAR-0262','Rahul Sharma','Refrigerator','Extended','03 Mar 2027','Under Review']]},
'Asset Management':{headers:['Asset ID','Asset Name','Assigned To','Branch','Condition'],rows:[['AST-001','Service Laptop','Anupam Borah','Guwahati','Good'],['AST-002','Vacuum Pump','Jyotish Das','Guwahati','Good'],['AST-003','Office Printer','Admin','Guwahati','Service Due']]},
'Reports & Analytics':{headers:['Report','Period','Last Generated','Availability'],rows:[['Service Performance','Monthly','Dec 2026','Sample preview'],['GST Sales Summary','Monthly','Dec 2026','Sample preview'],['Inventory Valuation','As of today','25 Dec 2026','Sample preview']]},
'Admin & User Management':{headers:['User','Role','Branch','Access Status'],rows:[['Ratul Gogoi','Administrator','Guwahati','Active'],['Anupam Borah','Engineer','Guwahati','Active'],['Jyotish Das','Engineer','Guwahati','Active']]},
'Multi-Branch Management':{headers:['Branch ID','Branch Name','Location','Service Team','Status'],rows:[['BR-001','Guwahati Main','Gotanagar, Guwahati','8','Active'],['BR-002','Guwahati West','Adabari, Guwahati','3','Active']]}
};
let active='Dashboard';
const nav=document.getElementById('navigation'),content=document.getElementById('content');
const groups=[...new Set(modules.map(m=>m[3]))];
function renderNav(){nav.innerHTML='';groups.forEach(g=>{const wrap=document.createElement('div');wrap.className='nav-group';modules.filter(m=>m[3]===g).forEach(m=>{const b=document.createElement('button');b.className='nav-item'+(active===m[0]?' active':'');b.innerHTML=`<span class="nav-icon">${m[1]}</span><span>${m[0]}</span>`;b.onclick=()=>go(m[0]);wrap.appendChild(b)});nav.appendChild(wrap)})}
function go(name){active=name;document.getElementById('crumb').textContent=name;renderNav();renderPage();document.getElementById('sidebar').classList.remove('open');}
function head(title,desc,actions=''){return `<div class="page-head"><div><div class="eyebrow">RC TECH SOLUTIONS / ${active.toUpperCase()}</div><h1>${title}</h1><p>${desc}</p></div><div class="head-actions">${actions}</div></div>`}
function table(headers,rows){return `<div class="panel table-panel"><div class="table-head"><h3>Recent records</h3><span>${rows.length} sample records</span></div><div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>`<td>${i===0?`<span class="strong">${v}</span>`:statusCell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`}
function statusCell(v){const s=String(v);if(['Pending','Assigned','In Progress','Completed','Paid','Overdue','Active','Renewal Due','Present','On Leave','Recorded','Under Review','Good','Service Due'].includes(s)){let c=['Pending','Overdue','Renewal Due','On Leave','Service Due'].includes(s)?'pending':['Assigned','In Progress','Under Review'].includes(s)?'progress':['Completed','Paid','Active','Present','Recorded','Good'].includes(s)?'':'closed';return `<span class="status ${c}">${s}</span>`}return s}
function renderDashboard(){return head('Good afternoon, Ratul','Here is what is happening across your service operations today.',`<button class="btn" id="dateBtn">25 Dec 2026 ▾</button><button class="btn primary" id="quickService">View Service Jobs</button>`)+`
<div class="stats">
<div class="stat-card"><div class="stat-top">Open Service Jobs <span class="stat-icon">⚙</span></div><div class="stat-value">24</div><div class="stat-foot"><span class="positive">6 assigned</span> · 4 awaiting action</div></div>
<div class="stat-card"><div class="stat-top">Today's Collections <span class="stat-icon">₹</span></div><div class="stat-value">₹18,450</div><div class="stat-foot">Across 11 transactions · sample data</div></div>
<div class="stat-card"><div class="stat-top">Parts Below Reorder <span class="stat-icon">▦</span></div><div class="stat-value">07</div><div class="stat-foot">Requires inventory review</div></div>
<div class="stat-card"><div class="stat-top">Active AMC Contracts <span class="stat-icon">▣</span></div><div class="stat-value">138</div><div class="stat-foot"><span class="positive">12 renewals</span> due this month</div></div>
</div>
<div class="dashboard-grid"><div class="panel"><div class="panel-head"><h3>Service & Revenue Overview</h3><span>Last 7 days · illustrative</span></div><div class="chart">${[42,65,51,78,60,90,72].map((v,i)=>`<div class="bar-wrap"><div class="bar ${i%2?'alt':''}" style="height:${v}%"></div><span class="bar-label">${['19','20','21','22','23','24','25'][i]} Dec</span></div>`).join('')}</div></div>
<div class="panel"><div class="panel-head"><h3>Recent Activity</h3><span>Latest updates</span></div><div class="activity">
<div class="activity-row"><span class="activity-dot"></span><div><strong>New service request received</strong><small>Aparna Das · Washing Machine · 10:42 AM</small></div></div>
<div class="activity-row"><span class="activity-dot" style="background:#24b7c7"></span><div><strong>Job assigned to Jyotish Das</strong><small>RC-AC-2612-040 · 10:18 AM</small></div></div>
<div class="activity-row"><span class="activity-dot" style="background:#e1a33e"></span><div><strong>Low stock alert</strong><small>Washer Control PCB · 4 units available</small></div></div>
<div class="activity-row"><span class="activity-dot" style="background:#15966b"></span><div><strong>Invoice payment received</strong><small>INV-26-1207 · ₹1,800 · Yesterday</small></div></div></div></div></div>
<div class="panel table-panel"><div class="table-head"><h3>Recent Service Jobs</h3><button class="btn" id="allJobs">View all jobs →</button></div><div class="table-wrap"><table><thead><tr>${['Job ID','Customer','Product','Engineer','Date','Status'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${jobs.slice(0,4).map(j=>`<tr><td><span class="strong">${j.ref}</span></td><td>${j.customer}</td><td>${j.product}</td><td>${j.engineer}</td><td>${j.date}</td><td>${statusCell(j.status)}</td></tr>`).join('')}</tbody></table></div></div>`}
function renderModule(name){const m=modules.find(x=>x[0]===name);const d=data[name];if(!d)return head(name,m[2])+`<div class="notice">This module is included in the navigation and database plan. Its operational screens will be built in the next implementation phase.</div>`+moduleCards();return head(name,m[2],`<button class="btn" id="exportCsv">Export CSV</button>`)+`<div class="notice">Sample records only. No live customer, employee, inventory or financial data is connected yet.</div><div class="filter-row"><input id="tableFilter" placeholder="Filter visible records…"><select id="recordStatus"><option value="">All records</option><option>Pending</option><option>Active</option><option>Completed</option></select></div><div id="moduleTable">${table(d.headers,d.rows)}</div>`}
function moduleCards(){return `<div class="module-grid">${modules.filter(m=>m[0]!=='Dashboard').map(m=>`<button class="module-card" data-module="${m[0]}"><span class="module-icon">${m[1]}</span><strong>${m[0]}</strong><small>${m[2]}</small><span class="module-meta"><span>Open module</span><span>→</span></span></button>`).join('')}</div>`}
function renderPage(){content.innerHTML=active==='Dashboard'?renderDashboard():renderModule(active);wirePage()}
function wirePage(){document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>go(b.dataset.module));const q=document.getElementById('quickService');if(q)q.onclick=()=>go('Service Management');const aj=document.getElementById('allJobs');if(aj)aj.onclick=()=>go('Service Management');const f=document.getElementById('tableFilter');if(f)f.addEventListener('input',filterRows);const st=document.getElementById('recordStatus');if(st)st.addEventListener('change',filterRows);const ex=document.getElementById('exportCsv');if(ex)ex.onclick=exportTable;const date=document.getElementById('dateBtn');if(date)date.onclick=()=>toast('Dashboard date is a fixed sample for this prototype.')}
function filterRows(){const d=data[active],term=(document.getElementById('tableFilter').value||'').toLowerCase(),status=document.getElementById('recordStatus').value;const rows=d.rows.filter(r=>r.join(' ').toLowerCase().includes(term)&&(!status||r.includes(status)));document.getElementById('moduleTable').innerHTML=table(d.headers,rows)}
function exportTable(){const d=data[active];const csv=[d.headers,...d.rows].map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=active.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-')+'.csv';a.click();URL.revokeObjectURL(url);toast('CSV sample exported.')}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
document.getElementById('menuToggle').onclick=()=>document.getElementById('sidebar').classList.toggle('open');
document.getElementById('helpBtn').onclick=()=>toast('Prototype only: sample data, no live integrations or backend yet.');
document.getElementById('globalSearch').addEventListener('input',e=>{const term=e.target.value.toLowerCase().trim();if(!term)return;const match=modules.find(m=>m[0].toLowerCase().includes(term));if(match&&term.length>2)go(match[0]);});
renderNav();renderPage();