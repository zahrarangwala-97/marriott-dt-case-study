const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
const names={Marriott_Case:'Main Case',Marriott_Supplement:'Technical Supplement',Marriott_Additional_Sources:'Additional Sources'};
for(const f of Object.keys(names)){await p.goto('file:///tmp/pdf/'+f+'.html');await p.pdf({path:process.argv[2]+'/'+f+'.pdf',format:'Letter',displayHeaderFooter:true,
headerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#555">Beyond the Check-In Desk: Marriott International | '+names[f]+'</div>',
footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#555">ITEC-617, Fall 2026. For classroom use only. Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
margin:{top:'0.9in',bottom:'0.9in',left:'0.9in',right:'0.9in'}});}await b.close();})();
