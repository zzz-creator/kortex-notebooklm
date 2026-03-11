const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/exportEditorModal-aJAJj_fI.js","assets/animations-xNeO8KSD.js","assets/logger-B9c7iWYQ.js","assets/marked.esm-X7KrpeLM.js"])))=>i.map(i=>d[i]);
import{_ as le}from"./preload-helper-BXl3LOEh.js";async function ce(j){const{type:d,notebookId:E,onAction:ee,onClose:G,user:Y,initialSelectedIds:V,closeOnAction:W,items:J}=j;let C=ee;C||(d==="download_sources"&&(C=async(t,r,e)=>{const o=await new Promise(n=>{chrome.runtime.sendMessage({type:"DOWNLOAD_SELECTED_SOURCES",data:{notebookId:E,selectedSourceIds:t,format:r}},n)});o&&o.success?e({success:!0,message:"Download started!"}):e({success:!1,message:o?.message||"Error occurred"})}),d==="delete_sources"&&(C=async(t,r,e)=>{const o=await new Promise(n=>{chrome.runtime.sendMessage({type:"DELETE_SOURCES",data:{notebookId:E,sourceIds:t}},n)});o&&o.success?e({success:!0,message:o.message||"Deleted."}):e({success:!1,message:o?.message||o?.error||"Failed to delete sources."})}));const Q=document.getElementById("kortex-download-modal-host");Q&&Q.remove();const te={download_sources:"Download Sources",delete_sources:"Delete Sources",download_notes:"Download Notes"},oe={download_sources:"Download Selected",delete_sources:"Delete Selected",download_notes:"Download Selected"},re={download_sources:"Filter sources...",delete_sources:"Filter sources...",download_notes:"Filter notes..."},ne=te[d]||"Download",q=oe[d]||"Download",se=re[d]||"Search...",_=d==="download_sources"||d==="download_notes",X=d==="delete_sources",g=document.createElement("div");g.id="kortex-download-modal-host",g.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: kortexModalFadeIn 0.3s ease-out;
  `;const z=document.createElement("div");z.style.cssText=`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
  `,z.addEventListener("click",()=>{A()});const f=document.createElement("div");if(f.style.cssText=`
    position: relative;
    width: 90%;
    max-width: 500px;
    max-height: 85vh;
    background: #ffffff;
    border-radius: 24px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    padding: 32px;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    animation: kortexModalSlideUp 0.3s ease-out;
    z-index: 100001;
    display: flex;
    flex-direction: column;
  `,f.addEventListener("click",t=>t.stopPropagation()),!document.getElementById("kortex-download-modal-styles")){const t=document.createElement("style");t.id="kortex-download-modal-styles",t.textContent=`
      @keyframes kortexModalFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes kortexModalSlideUp {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
      .kortex-modal-search {
        width: 100%;
        padding: 12px 16px;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        font-size: 15px;
        font-family: inherit;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-sizing: border-box;
      }
      .kortex-modal-search:focus {
        outline: none;
        border-color: #10b981;
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
      }
      .kortex-modal-select-all {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        margin-bottom: 12px;
        cursor: pointer;
        border-radius: 12px;
        transition: background 0.2s;
      }
      .kortex-modal-select-all:hover {
        background: #f1f5f9;
      }
      .kortex-modal-select-all input {
        width: 18px;
        height: 18px;
        cursor: pointer;
        accent-color: #10b981;
      }
      .kortex-modal-select-all label {
        font-size: 14px;
        font-weight: 600;
        color: #475569;
        cursor: pointer;
      }
      .kortex-modal-format-options {
        display: flex;
        gap: 16px;
        padding: 12px;
        margin-bottom: 16px;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        background: #f8fafc;
      }
      .kortex-modal-format-options label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 500;
        color: #475569;
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 8px;
        transition: all 0.2s;
      }
      .kortex-modal-format-options label:hover {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
      }
      .kortex-modal-format-options input[type="radio"]:checked + span {
        color: #10b981;
        font-weight: 600;
      }
      .kortex-modal-format-options input[type="radio"] {
        accent-color: #10b981;
      }
      .kortex-modal-items {
        flex: 1;
        min-height: 200px;
        max-height: 400px;
        overflow-y: auto;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        padding: 12px;
        margin-bottom: 20px;
        background: #ffffff;
      }
      .kortex-modal-item {
        display: flex;
        align-items: center;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 8px;
        cursor: pointer;
        transition: all 0.2s;
        border: 2px solid transparent;
      }
      .kortex-modal-item:hover {
        background: #f1f5f9;
        border-color: #cbd5e1;
      }
      .kortex-modal-item input[type="checkbox"] {
        margin-right: 12px;
        width: 18px;
        height: 18px;
        cursor: pointer;
        accent-color: #10b981;
      }
      .kortex-modal-item span {
        font-size: 14px;
        color: #1e293b;
        font-weight: 500;
      }
      .kortex-modal-button {
        width: 100%;
        padding: 14px 24px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: #ffffff;
        border: none;
        border-radius: 12px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.3);
      }
      .kortex-modal-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 12px 30px -5px rgba(16, 185, 129, 0.4);
      }
      .kortex-modal-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .kortex-modal-loading {
        text-align: center;
        padding: 40px 20px;
        color: #64748b;
        font-weight: 500;
      }
      .kortex-modal-error {
        text-align: center;
        padding: 40px 20px;
        color: #dc2626;
        font-weight: 500;
      }
      .kortex-modal-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 32px;
        height: 32px;
        border: none;
        background: transparent;
        font-size: 24px;
        color: #94a3b8;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        transition: all 0.2s;
      }
      .kortex-modal-close:hover {
        background: #f1f5f9;
        color: #475569;
      }
      .kortex-modal-group-header {
        font-size: 11px;
        font-weight: 800;
        color: #94a3b8;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin: 16px 4px 8px 4px;
        padding-bottom: 4px;
        border-bottom: 1px solid #f1f5f9;
      }
      .kortex-modal-item-badge {
        font-size: 10px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 4px;
        background: #f1f5f9;
        color: #64748b;
        margin-left: auto;
      }
    `,document.head.appendChild(t)}const F=document.createElement("h2");F.style.cssText=`
    font-size: 28px;
    font-weight: 800;
    color: #1e293b;
    margin: 0 0 24px 0;
    letter-spacing: -0.5px;
    text-align: center;
  `,F.textContent=ne;const L=document.createElement("button");L.className="kortex-modal-close",L.innerHTML="×",L.addEventListener("click",()=>A());const v=document.createElement("input");v.type="text",v.className="kortex-modal-search",v.placeholder=se;const S=document.createElement("div");S.className="kortex-modal-select-all";const b=document.createElement("input");b.type="checkbox",b.id="kortex-select-all";const B=document.createElement("label");B.setAttribute("for","kortex-select-all"),B.textContent="Select All",S.appendChild(b),S.appendChild(B);let u=null;X&&(u=document.createElement("button"),u.textContent="Select Duplicates",u.style.cssText=`
      margin-left: auto;
      padding: 8px 14px;
      background: transparent;
      color: #64748b;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    `,u.addEventListener("mouseenter",()=>{u.style.background="#f8fafc",u.style.borderColor="#cbd5e1",u.style.color="#475569"}),u.addEventListener("mouseleave",()=>{u.style.background="transparent",u.style.borderColor="#e2e8f0",u.style.color="#64748b"}),u.addEventListener("click",()=>{const t=new Map,r=i.querySelectorAll('input[type="checkbox"]');r.forEach(e=>{const o=e.closest(".kortex-modal-item");if(!o)return;const n=o.querySelector("span");if(!n)return;const l=n.textContent.trim();t.has(l)||t.set(l,e)}),r.forEach(e=>{const o=e.closest(".kortex-modal-item");if(!o)return;const n=o.querySelector("span");if(!n)return;const l=n.textContent.trim();t.get(l)!==e?e.checked=!0:e.checked=!1}),T()}),S.appendChild(u));let y=null;_&&(y=document.createElement("div"),y.className="kortex-modal-format-options",[{value:"md",label:"Markdown (.md)"},{value:"txt",label:"Plain Text (.txt)"},{value:"pdf",label:"PDF (.pdf)"}].forEach(r=>{const e=document.createElement("label");e.style.cssText=`
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 8px;
        transition: all 0.2s;
      `;const o=document.createElement("input");o.type="radio",o.name="kortex-format",o.value=r.value,o.style.cssText="accent-color: #10b981; cursor: pointer;",r.value==="md"&&(o.checked=!0);const n=document.createElement("span");n.textContent=r.label,n.style.cssText="font-size: 14px; font-weight: 500; color: #475569;",e.appendChild(o),e.appendChild(n),e.addEventListener("mouseenter",()=>{o.checked||(e.style.background="rgba(16, 185, 129, 0.1)",n.style.color="#10b981")}),e.addEventListener("mouseleave",()=>{o.checked||(e.style.background="transparent",n.style.color="#475569")}),o.addEventListener("change",()=>{y.querySelectorAll("label").forEach(l=>{const s=l.querySelector("span");l.querySelector("input").checked?(l.style.background="rgba(16, 185, 129, 0.15)",s&&(s.style.color="#10b981"),s&&(s.style.fontWeight="600")):(l.style.background="transparent",s&&(s.style.color="#475569"),s&&(s.style.fontWeight="500"))})}),o.checked&&(e.style.background="rgba(16, 185, 129, 0.15)",n.style.color="#10b981",n.style.fontWeight="600"),y.appendChild(e)}));const i=document.createElement("div");i.className="kortex-modal-items",i.innerHTML='<div class="kortex-modal-loading">Loading...</div>';let c=null;const ae=!!Y&&(Y.tier||"").toString().toLowerCase()==="pro";_&&(c=document.createElement("button"),c.className="kortex-modal-button",c.style.cssText=`
      width: auto;
      padding: 14px 24px;
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: #ffffff;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.3);
      margin-right: 12px;
    `,c.disabled=!0,c.textContent="Preview",c.addEventListener("mouseenter",()=>{c.disabled||(c.style.transform="translateY(-2px)",c.style.boxShadow="0 12px 30px -5px rgba(99, 102, 241, 0.4)")}),c.addEventListener("mouseleave",()=>{c.style.transform="translateY(0)",c.style.boxShadow="0 10px 25px -5px rgba(99, 102, 241, 0.3)"}));const m=document.createElement("button");m.className="kortex-modal-button",m.disabled=!0,m.textContent=q,X&&(m.style.background="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",m.style.boxShadow="0 10px 25px -5px rgba(239, 68, 68, 0.3)",m.addEventListener("mouseenter",()=>{m.disabled||(m.style.boxShadow="0 12px 30px -5px rgba(239, 68, 68, 0.4)")}),m.addEventListener("mouseleave",()=>{m.style.boxShadow="0 10px 25px -5px rgba(239, 68, 68, 0.3)"}));let $=[],N=[],P=!0;function H(t){if(i.innerHTML="",t.length===0){i.innerHTML='<div class="kortex-modal-loading">No items found.</div>';return}const r=["Slides","Infographic","Mind Map","Video Overview","Audio Overview"],e={doc:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #64748b;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',asset:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #10b981;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',slides:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #eab308;"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>'};if(d==="download_notes"){const n=t.filter(a=>a.type!=="Quiz"&&a.type!=="Data Table"&&a.type!=="Flashcard"&&a.type!=="Flashcards"),l=n.filter(a=>!r.includes(a.type)),s=n.filter(a=>r.includes(a.type));if(l.length>0){const a=document.createElement("div");a.className="kortex-modal-group-header",a.textContent="Documents",i.appendChild(a),l.forEach(p=>o(p,e.doc))}if(s.length>0){const a=document.createElement("div");a.className="kortex-modal-group-header",a.textContent="Visual Assets",i.appendChild(a),s.forEach(p=>{const x=p.type==="Slides"?e.slides:e.asset;o(p,x)})}}else t.forEach(n=>o(n,e.doc));function o(n,l){const s=document.createElement("div");s.className="kortex-modal-item",s.addEventListener("click",()=>{const h=s.querySelector("input");h.checked=!h.checked,T();const k=i.querySelectorAll('input[type="checkbox"]'),R=i.querySelectorAll('input[type="checkbox"]:checked').length;b.checked=k.length===R});const a=document.createElement("input");a.type="checkbox",a.dataset.id=n.id,a.addEventListener("click",h=>h.stopPropagation()),Array.isArray(V)?a.checked=V.includes(n.id):d!=="delete_sources"&&(a.checked=!0);const p=document.createElement("div");p.innerHTML=l,p.style.display="flex",p.style.alignItems="center";const x=document.createElement("span");if(d==="download_notes"?x.innerHTML=`${n.title} <span style="color: #94a3b8; font-size: 0.9em; font-weight: 400;">(${n.type})</span>`:x.textContent=n.name,s.appendChild(a),s.appendChild(p),s.appendChild(x),d==="download_notes"&&r.includes(n.type)){const h=document.createElement("div");h.className="kortex-modal-item-badge";let k="PNG";n.type==="Slides"&&(k="PDF"),n.type==="Mind Map"&&(k="PNG"),n.type==="Video Overview"&&(k="MP4"),n.type==="Audio Overview"&&(k="MP4"),h.textContent=k,s.appendChild(h)}i.appendChild(s)}T()}function T(){const t=i.querySelectorAll('input[type="checkbox"]:checked').length;m.disabled=t===0,m.textContent=t>0?`${q} (${t})`:q,c&&(c.disabled=t===0);const r=i.querySelectorAll('input[type="checkbox"]');b.checked=r.length>0&&r.length===t}v.addEventListener("input",()=>{const t=v.value.toLowerCase();N=$.filter(r=>{if(d==="download_notes"){const e=(r.title||"").toLowerCase(),o=(r.type||"").toLowerCase();return e.includes(t)||o.includes(t)}else return(r.name||"").toLowerCase().includes(t)}),H(N)}),b.addEventListener("change",()=>{i.querySelectorAll('input[type="checkbox"]').forEach(r=>{r.checked=b.checked}),T()}),i.addEventListener("change",t=>{if(t.target.matches('input[type="checkbox"]')){T();const r=i.querySelectorAll('input[type="checkbox"]'),e=i.querySelectorAll('input[type="checkbox"]:checked').length;b.checked=r.length===e}}),c&&c.addEventListener("click",async()=>{const t=Array.from(i.querySelectorAll('input[type="checkbox"]:checked')).map(e=>e.dataset.id);if(t.length===0)return;if(!ae){chrome&&chrome.runtime&&chrome.runtime.sendMessage?chrome.runtime.sendMessage({type:"OPEN_UPGRADE_POPUP",data:{reason:"feature_limit",feature:"preview"}},()=>{chrome.runtime.lastError&&console.error("Kortex: Error opening upgrade popup:",chrome.runtime.lastError.message)}):console.error("Kortex: Chrome runtime is not available");return}let r="md";if(_){const e=y.querySelector('input[name="kortex-format"]:checked');e&&(r=e.value)}c.disabled=!0,c.textContent="Loading preview...";try{const{showExportEditorModal:e}=await le(async()=>{const{showExportEditorModal:s}=await import("./exportEditorModal-aJAJj_fI.js");return{showExportEditorModal:s}},__vite__mapDeps([0,1,2,3])),o=d==="download_notes",n=await Promise.all(t.map(async s=>{const a=$.find(I=>I.id===s);if(!a)return null;let p="",x="",h=r==="json"?"application/json":`text/${r}`;if(o){x=a.title||"Unknown Note";const w=(typeof a.content=="string"?a.content:JSON.stringify(a.content,null,2)).replace(/\\?`/g,"\\`").replace(/\\?\*/g,"\\*").replace(/\\?_/g,"\\_").replace(/\\?\[/g,"\\[").replace(/\\?\]/g,"\\]");r==="txt"?p=`${x}

${w}`:p=`# ${x}

${w}`}else{x=a.name||"Unknown Source";const I=a&&a.notebookId?a.notebookId:E,w=await new Promise((O,M)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){M(new Error("Chrome runtime is not available"));return}const Z=setTimeout(()=>{M(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_SOURCE_CONTENT_FOR_PREVIEW",data:{notebookId:I,sourceId:s,format:r}},U=>{if(clearTimeout(Z),chrome.runtime.lastError){const K=chrome.runtime.lastError.message;K&&K.includes("Receiving end does not exist")?M(new Error("Background script is not available. Please refresh the page and try again.")):M(new Error(K))}else O(U)})}catch(U){clearTimeout(Z),M(U)}}).catch(O=>(console.error("Kortex: Error fetching source content for preview:",O),{success:!1,message:O.message}));!w||!w.success?p=`Error loading content for ${x}: ${w?.message||"Unknown error"}`:p=w.content||""}const R=`${x.replaceAll(/[<>:"/\\|?*]/g,"_")}.${r}`;return{name:x,content:p,format:r,filename:R,mimeType:h}}));if(!P){console.log("Kortex: Modal was closed, aborting preview");return}const l=n.filter(s=>s!==null);if(l.length>0){A();const s=l[0];e({content:s.content,format:s.format,filename:s.filename,mimeType:s.mimeType},{files:l,onFileChange:(a,p)=>{console.log("Kortex: Switched to file:",p.name)}})}else{if(!P)return;alert(`Could not load ${o?"note":"source"} content for preview`),c.disabled=!1,c.textContent="Preview"}}catch(e){if(console.error("Kortex: Error showing preview:",e),!P)return;const o=e.message||"Unknown error";alert(`Error loading preview: ${o}. Please try again.`),c.disabled=!1,c.textContent="Preview"}}),m.addEventListener("click",async()=>{const t=Array.from(i.querySelectorAll('input[type="checkbox"]:checked')).map(e=>e.dataset.id);if(t.length===0)return;let r="md";if(_){const e=y.querySelector('input[name="kortex-format"]:checked');e&&(r=e.value)}W?A():(i.innerHTML='<div class="kortex-modal-loading">Processing...</div>',m.disabled=!0),C&&await C(t,r,e=>{W||(e.success?i.innerHTML=`<div class="kortex-modal-loading" style="color: #10b981;">${e.message||"Success!"}</div>`:i.innerHTML=`<div class="kortex-modal-error">${e.message||"Error occurred"}</div>`)}),m.disabled=!1,setTimeout(()=>H(N),2e3)});function A(){if(P=!1,g.style.animation="kortexModalFadeOut 0.3s ease-in",f.style.animation="kortexModalSlideDown 0.3s ease-in",!document.getElementById("kortex-download-modal-fadeout-styles")){const t=document.createElement("style");t.id="kortex-download-modal-fadeout-styles",t.textContent=`
        @keyframes kortexModalFadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes kortexModalSlideDown {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(20px);
            opacity: 0;
          }
        }
      `,document.head.appendChild(t)}setTimeout(()=>{g.parentNode&&g.remove(),G&&G(),document.body.style.overflow=""},300)}const D=document.createElement("div");D.style.cssText="display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 24px;",c&&D.appendChild(c),D.appendChild(m),f.appendChild(L),f.appendChild(F),f.appendChild(v),f.appendChild(S),y&&f.appendChild(y),f.appendChild(i),f.appendChild(D),g.appendChild(z),g.appendChild(f),document.body.appendChild(g),document.body.style.overflow="hidden";try{let t=[];if(Array.isArray(J))t=J;else if(d==="download_sources"||d==="delete_sources"){const r=await new Promise((e,o)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){o(new Error("Chrome runtime is not available"));return}const n=setTimeout(()=>{o(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_NOTEBOOK_SOURCES",data:{notebookId:E}},l=>{if(clearTimeout(n),chrome.runtime.lastError){const s=chrome.runtime.lastError.message;s&&s.includes("Receiving end does not exist")?o(new Error("Background script is not available. Please refresh the page and try again.")):o(new Error(s))}else e(l)})}catch(l){clearTimeout(n),o(l)}}).catch(e=>(console.error("Kortex: Error loading sources:",e),{success:!1,message:e.message}));if(r&&r.success&&r.sources)t=r.sources;else{i.innerHTML=`<div class="kortex-modal-error">${r?.message||"Could not load sources."}</div>`;return}}else if(d==="download_notes"){const r=await new Promise((e,o)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){o(new Error("Chrome runtime is not available"));return}const n=setTimeout(()=>{o(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_GENERATED_CONTENT",data:{notebookId:E}},l=>{if(clearTimeout(n),chrome.runtime.lastError){const s=chrome.runtime.lastError.message;s&&s.includes("Receiving end does not exist")?o(new Error("Background script is not available. Please refresh the page and try again.")):o(new Error(s))}else e(l)})}catch(l){clearTimeout(n),o(l)}}).catch(e=>(console.error("Kortex: Error loading notes:",e),{success:!1,message:e.message}));if(r&&r.success&&r.notes)t=r.notes;else{i.innerHTML=`<div class="kortex-modal-error">${r?.message||"Could not load notes."}</div>`;return}}$=t,N=t,H(t)}catch(t){console.error("Kortex: Error loading modal data:",t),i.innerHTML='<div class="kortex-modal-error">Error loading data.</div>'}}export{ce as showDownloadModal};
