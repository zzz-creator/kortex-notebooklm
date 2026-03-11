const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/exportEditorModal-SqAAIsNs.js","assets/animations-DHovbDZP.js","assets/messaging-DHn1WZwf.js","assets/logger-B9c7iWYQ.js","assets/marked.esm-X7KrpeLM.js"])))=>i.map(i=>d[i]);
import{_ as me}from"./preload-helper-BXl3LOEh.js";function ue(){return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function xe(p){return{background:p?"#1f1f1f":"#ffffff",surface:p?"#2d2d2d":"#f8fafc",surfaceHover:p?"#3d3d3d":"#f1f5f9",text:p?"#e6e6e6":"#1e293b",textSecondary:p?"#9ca3af":"#475569",textMuted:p?"#6b7280":"#64748b",border:p?"#404040":"#e2e8f0",borderHover:p?"#525252":"#cbd5e1",primary:"#10b981",primaryHover:"#059669",danger:"#ef4444",dangerHover:"#dc2626",overlay:p?"rgba(0, 0, 0, 0.7)":"rgba(0, 0, 0, 0.5)",shadow:p?"0 25px 50px -12px rgba(0, 0, 0, 0.5)":"0 25px 50px -12px rgba(0, 0, 0, 0.25)",inputBg:p?"#2d2d2d":"#ffffff",itemHover:p?"#374151":"#f1f5f9"}}async function ge(p){const{type:m,notebookId:$,onAction:ae,onClose:J,user:Q,initialSelectedIds:X,closeOnAction:Z,items:j}=p,ee=m==="delete_sources"?Z!==!1:!!Z;let T=ae;T||(m==="download_sources"&&(T=async(n,r,e)=>{const t=await new Promise(s=>{chrome.runtime.sendMessage({type:"DOWNLOAD_SELECTED_SOURCES",data:{notebookId:$,selectedSourceIds:n,format:r}},s)});t&&t.success?e({success:!0,message:"Download started!"}):e({success:!1,message:t?.message||"Error occurred"})}),m==="delete_sources"&&(T=async(n,r,e)=>{const t=await new Promise(s=>{chrome.runtime.sendMessage({type:"DELETE_SOURCES",data:{notebookId:$,sourceIds:n}},s)});t&&t.success?e({success:!0,message:t.message||"Deleted."}):e({success:!1,message:t?.message||t?.error||"Failed to delete sources."})}));const te=document.getElementById("kortex-download-modal-host");te&&te.remove();const u=ue()==="dark",o=xe(u),se={download_sources:"Download Sources",delete_sources:"Delete Sources",download_notes:"Download Notes"},le={download_sources:"Download Selected",delete_sources:"Delete Selected",download_notes:"Download Selected"},ie={download_sources:"Filter sources...",delete_sources:"Filter sources...",download_notes:"Filter notes..."},de=se[m]||"Download",z=le[m]||"Download",ce=ie[m]||"Search...",N=m==="download_sources"||m==="download_notes",oe=m==="delete_sources",k=document.createElement("div");k.id="kortex-download-modal-host",k.style.cssText=`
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
  `;const D=document.createElement("div");D.style.cssText=`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${o.overlay};
    backdrop-filter: blur(4px);
  `,D.addEventListener("click",()=>{O()});const b=document.createElement("div");b.style.cssText=`
    position: relative;
    width: 90%;
    max-width: 500px;
    max-height: 85vh;
    background: ${o.background};
    border-radius: 24px;
    box-shadow: ${o.shadow};
    padding: 32px;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    animation: kortexModalSlideUp 0.3s ease-out;
    z-index: 100001;
    display: flex;
    flex-direction: column;
    color: ${o.text};
  `,b.addEventListener("click",n=>n.stopPropagation());const re=document.getElementById("kortex-download-modal-styles");re&&re.remove();const F=document.createElement("style");F.id="kortex-download-modal-styles",F.textContent=`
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
        border: 2px solid ${o.border};
        border-radius: 12px;
        font-size: 15px;
        font-family: inherit;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-sizing: border-box;
        background: ${o.inputBg};
        color: ${o.text};
      }
      .kortex-modal-search:focus {
        outline: none;
        border-color: ${o.primary};
        box-shadow: 0 0 0 3px ${u?"rgba(16, 185, 129, 0.2)":"rgba(16, 185, 129, 0.1)"};
      }
      .kortex-modal-search::placeholder {
        color: ${o.textMuted};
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
        background: ${o.itemHover};
      }
      .kortex-modal-select-all input {
        width: 18px;
        height: 18px;
        cursor: pointer;
        accent-color: ${o.primary};
      }
      .kortex-modal-select-all label {
        font-size: 14px;
        font-weight: 600;
        color: ${o.textSecondary};
        cursor: pointer;
      }
      .kortex-modal-format-options {
        display: flex;
        gap: 16px;
        padding: 12px;
        margin-bottom: 16px;
        border: 2px solid ${o.border};
        border-radius: 12px;
        background: ${o.surface};
      }
      .kortex-modal-format-options label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 500;
        color: ${o.textSecondary};
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 8px;
        transition: all 0.2s;
      }
      .kortex-modal-format-options label:hover {
        background: ${u?"rgba(16, 185, 129, 0.15)":"rgba(16, 185, 129, 0.1)"};
        color: ${o.primary};
      }
      .kortex-modal-format-options input[type="radio"]:checked + span {
        color: ${o.primary};
        font-weight: 600;
      }
      .kortex-modal-format-options input[type="radio"] {
        accent-color: ${o.primary};
      }
      .kortex-modal-items {
        flex: 1;
        min-height: 100px;
        overflow-y: auto;
        border: 2px solid ${o.border};
        border-radius: 12px;
        padding: 12px;
        margin-bottom: 20px;
        background: ${o.inputBg};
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
        background: ${o.itemHover};
        border-color: ${o.borderHover};
      }
      .kortex-modal-item input[type="checkbox"] {
        margin-right: 12px;
        width: 18px;
        height: 18px;
        cursor: pointer;
        accent-color: ${o.primary};
      }
      .kortex-modal-item span {
        font-size: 14px;
        color: ${o.text};
        font-weight: 500;
      }
      .kortex-modal-button {
        width: 100%;
        padding: 14px 24px;
        background: linear-gradient(135deg, ${o.primary} 0%, ${o.primaryHover} 100%);
        color: #ffffff;
        border: none;
        border-radius: 12px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 10px 25px -5px ${u?"rgba(16, 185, 129, 0.25)":"rgba(16, 185, 129, 0.3)"};
      }
      .kortex-modal-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 12px 30px -5px ${u?"rgba(16, 185, 129, 0.35)":"rgba(16, 185, 129, 0.4)"};
      }
      .kortex-modal-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .kortex-modal-loading {
        text-align: center;
        padding: 40px 20px;
        color: ${o.textMuted};
        font-weight: 500;
      }
      .kortex-modal-error {
        text-align: center;
        padding: 40px 20px;
        color: ${u?"#f87171":"#dc2626"};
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
        color: ${o.textMuted};
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        transition: all 0.2s;
      }
      .kortex-modal-close:hover {
        background: ${o.itemHover};
        color: ${o.textSecondary};
      }
      .kortex-modal-group-header {
        font-size: 11px;
        font-weight: 800;
        color: ${o.textMuted};
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin: 16px 4px 8px 4px;
        padding-bottom: 4px;
        border-bottom: 1px solid ${o.border};
      }
      .kortex-modal-item-badge {
        font-size: 10px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 4px;
        background: ${o.surface};
        color: ${o.textMuted};
        margin-left: auto;
      }
      /* Scrollbar styling for dark mode */
      .kortex-modal-items::-webkit-scrollbar {
        width: 8px;
      }
      .kortex-modal-items::-webkit-scrollbar-track {
        background: ${u?"#2d2d2d":"#f1f5f9"};
        border-radius: 4px;
      }
      .kortex-modal-items::-webkit-scrollbar-thumb {
        background: ${u?"#525252":"#cbd5e1"};
        border-radius: 4px;
      }
      .kortex-modal-items::-webkit-scrollbar-thumb:hover {
        background: ${u?"#6b7280":"#94a3b8"};
      }
    `,document.head.appendChild(F);const R=document.createElement("h2");R.style.cssText=`
    font-size: 28px;
    font-weight: 800;
    color: ${o.text};
    margin: 0 0 24px 0;
    letter-spacing: -0.5px;
    text-align: center;
  `,R.textContent=de;const A=document.createElement("button");A.className="kortex-modal-close",A.innerHTML="×",A.addEventListener("click",()=>O());const S=document.createElement("input");S.type="text",S.className="kortex-modal-search",S.placeholder=ce;const M=document.createElement("div");M.className="kortex-modal-select-all";const w=document.createElement("input");w.type="checkbox",w.id="kortex-select-all";const U=document.createElement("label");U.setAttribute("for","kortex-select-all"),U.textContent="Select All",M.appendChild(w),M.appendChild(U);let f=null;oe&&(f=document.createElement("button"),f.textContent="Select Duplicates",f.style.cssText=`
      margin-left: auto;
      padding: 8px 14px;
      background: transparent;
      color: ${o.textMuted};
      border: 2px solid ${o.border};
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    `,f.addEventListener("mouseenter",()=>{f.style.background=o.surface,f.style.borderColor=o.borderHover,f.style.color=o.textSecondary}),f.addEventListener("mouseleave",()=>{f.style.background="transparent",f.style.borderColor=o.border,f.style.color=o.textMuted}),f.addEventListener("click",()=>{const n=new Map,r=d.querySelectorAll('input[type="checkbox"]');r.forEach(t=>{const s=t.closest(".kortex-modal-item");if(!s)return;const i=s.querySelector("span");if(!i)return;const a=i.textContent.trim();n.has(a)||n.set(a,t)});let e=!1;if(r.forEach(t=>{const s=t.closest(".kortex-modal-item");if(!s)return;const i=s.querySelector("span");if(!i)return;const a=i.textContent.trim();n.get(a)!==t?(t.checked=!0,e=!0):t.checked=!1}),e)typeof p.onToast=="function"&&p.onToast("Duplicates selected","success");else if(typeof p.onToast=="function")p.onToast("No duplicates found","info");else{const t=f.textContent;f.textContent="No duplicates",setTimeout(()=>{f.textContent=t},2e3)}_()}),M.appendChild(f));let v=null;N&&(v=document.createElement("div"),v.className="kortex-modal-format-options",[{value:"md",label:"Markdown (.md)"},{value:"txt",label:"Plain Text (.txt)"},{value:"pdf",label:"PDF (.pdf)"}].forEach(r=>{const e=document.createElement("label");e.style.cssText=`
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 8px;
        transition: all 0.2s;
      `;const t=document.createElement("input");t.type="radio",t.name="kortex-format",t.value=r.value,t.style.cssText="accent-color: #10b981; cursor: pointer;",r.value==="md"&&(t.checked=!0);const s=document.createElement("span");s.textContent=r.label,s.style.cssText=`font-size: 14px; font-weight: 500; color: ${o.textSecondary};`,e.appendChild(t),e.appendChild(s),e.addEventListener("mouseenter",()=>{t.checked||(e.style.background=u?"rgba(16, 185, 129, 0.15)":"rgba(16, 185, 129, 0.1)",s.style.color=o.primary)}),e.addEventListener("mouseleave",()=>{t.checked||(e.style.background="transparent",s.style.color=o.textSecondary)}),t.addEventListener("change",()=>{v.querySelectorAll("label").forEach(i=>{const a=i.querySelector("span");i.querySelector("input").checked?(i.style.background=u?"rgba(16, 185, 129, 0.2)":"rgba(16, 185, 129, 0.15)",a&&(a.style.color=o.primary),a&&(a.style.fontWeight="600")):(i.style.background="transparent",a&&(a.style.color=o.textSecondary),a&&(a.style.fontWeight="500"))})}),t.checked&&(e.style.background=u?"rgba(16, 185, 129, 0.2)":"rgba(16, 185, 129, 0.15)",s.style.color=o.primary,s.style.fontWeight="600"),v.appendChild(e)}));const d=document.createElement("div");d.className="kortex-modal-items",d.innerHTML='<div class="kortex-modal-loading">Loading...</div>';let c=null;const pe=!!Q&&(Q.tier||"").toString().toLowerCase()==="pro";N&&(c=document.createElement("button"),c.className="kortex-modal-button",c.style.cssText=`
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
      box-shadow: 0 10px 25px -5px ${u?"rgba(99, 102, 241, 0.25)":"rgba(99, 102, 241, 0.3)"};
      margin-right: 12px;
    `,c.disabled=!0,c.textContent="Preview",c.addEventListener("mouseenter",()=>{c.disabled||(c.style.transform="translateY(-2px)",c.style.boxShadow=`0 12px 30px -5px ${u?"rgba(99, 102, 241, 0.35)":"rgba(99, 102, 241, 0.4)"}`)}),c.addEventListener("mouseleave",()=>{c.style.transform="translateY(0)",c.style.boxShadow=`0 10px 25px -5px ${u?"rgba(99, 102, 241, 0.25)":"rgba(99, 102, 241, 0.3)"}`}));const g=document.createElement("button");g.className="kortex-modal-button",g.disabled=!0,g.textContent=z,oe&&(g.style.background=`linear-gradient(135deg, ${o.danger} 0%, ${o.dangerHover} 100%)`,g.style.boxShadow=`0 10px 25px -5px ${u?"rgba(239, 68, 68, 0.25)":"rgba(239, 68, 68, 0.3)"}`,g.addEventListener("mouseenter",()=>{g.disabled||(g.style.boxShadow=`0 12px 30px -5px ${u?"rgba(239, 68, 68, 0.35)":"rgba(239, 68, 68, 0.4)"}`)}),g.addEventListener("mouseleave",()=>{g.style.boxShadow=`0 10px 25px -5px ${u?"rgba(239, 68, 68, 0.25)":"rgba(239, 68, 68, 0.3)"}`}));let K=[],P=[],I=!0;function G(n){if(d.innerHTML="",n.length===0){d.innerHTML='<div class="kortex-modal-loading">No items found.</div>';return}const r=["Slides","Infographic","Mind Map","Video Overview","Audio Overview"],e={doc:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #64748b;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',asset:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #10b981;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',slides:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; color: #eab308;"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>'};if(m==="download_notes"){const s=n.filter(l=>l.type!=="Quiz"&&l.type!=="Data Table"&&l.type!=="Flashcard"&&l.type!=="Flashcards"),i=s.filter(l=>!r.includes(l.type)),a=s.filter(l=>r.includes(l.type));if(i.length>0){const l=document.createElement("div");l.className="kortex-modal-group-header",l.textContent="Documents",d.appendChild(l),i.forEach(x=>t(x,e.doc))}if(a.length>0){const l=document.createElement("div");l.className="kortex-modal-group-header",l.textContent="Visual Assets",d.appendChild(l),a.forEach(x=>{const h=x.type==="Slides"?e.slides:e.asset;t(x,h)})}}else n.forEach(s=>t(s,e.doc));function t(s,i){const a=document.createElement("div");a.className="kortex-modal-item",a.addEventListener("click",()=>{const y=a.querySelector("input");y.checked=!y.checked,_();const E=d.querySelectorAll('input[type="checkbox"]'),Y=d.querySelectorAll('input[type="checkbox"]:checked').length;w.checked=E.length===Y});const l=document.createElement("input");l.type="checkbox",l.dataset.id=s.id,l.addEventListener("click",y=>y.stopPropagation()),Array.isArray(X)?l.checked=X.includes(s.id):m!=="delete_sources"&&(l.checked=!0);const x=document.createElement("div");x.innerHTML=i,x.style.display="flex",x.style.alignItems="center";const h=document.createElement("span");if(m==="download_notes"?h.innerHTML=`${s.title} <span style="color: ${o.textMuted}; font-size: 0.9em; font-weight: 400;">(${s.type})</span>`:h.textContent=s.name,a.appendChild(l),a.appendChild(x),a.appendChild(h),m==="download_notes"&&r.includes(s.type)){const y=document.createElement("div");y.className="kortex-modal-item-badge";let E="PNG";s.type==="Slides"&&(E="PDF"),s.type==="Mind Map"&&(E="PNG"),s.type==="Video Overview"&&(E="MP4"),s.type==="Audio Overview"&&(E="MP4"),y.textContent=E,a.appendChild(y)}d.appendChild(a)}_()}function _(){const n=d.querySelectorAll('input[type="checkbox"]:checked').length;g.disabled=n===0,g.textContent=n>0?`${z} (${n})`:z,c&&(c.disabled=n===0);const r=d.querySelectorAll('input[type="checkbox"]');w.checked=r.length>0&&r.length===n}S.addEventListener("input",()=>{const n=S.value.toLowerCase();P=K.filter(r=>{if(m==="download_notes"){const e=(r.title||"").toLowerCase(),t=(r.type||"").toLowerCase();return e.includes(n)||t.includes(n)}else return(r.name||"").toLowerCase().includes(n)}),G(P)}),w.addEventListener("change",()=>{d.querySelectorAll('input[type="checkbox"]').forEach(r=>{r.checked=w.checked}),_()}),d.addEventListener("change",n=>{if(n.target.matches('input[type="checkbox"]')){_();const r=d.querySelectorAll('input[type="checkbox"]'),e=d.querySelectorAll('input[type="checkbox"]:checked').length;w.checked=r.length===e}}),c&&c.addEventListener("click",async()=>{const n=Array.from(d.querySelectorAll('input[type="checkbox"]:checked')).map(e=>e.dataset.id);if(n.length===0)return;if(!pe){chrome&&chrome.runtime&&chrome.runtime.sendMessage?chrome.runtime.sendMessage({type:"OPEN_UPGRADE_POPUP",data:{reason:"feature_limit",feature:"preview"}},()=>{chrome.runtime.lastError&&console.error("Kortex: Error opening upgrade popup:",chrome.runtime.lastError.message)}):console.error("Kortex: Chrome runtime is not available");return}let r="md";if(N){const e=v.querySelector('input[name="kortex-format"]:checked');e&&(r=e.value)}c.disabled=!0,c.textContent="Loading preview...";try{const{showExportEditorModal:e}=await me(async()=>{const{showExportEditorModal:a}=await import("./exportEditorModal-SqAAIsNs.js");return{showExportEditorModal:a}},__vite__mapDeps([0,1,2,3,4])),t=m==="download_notes",s=await Promise.all(n.map(async a=>{const l=K.find(B=>B.id===a);if(!l)return null;let x="",h="",y=r==="json"?"application/json":`text/${r}`;if(t){h=l.title||"Unknown Note";const C=(typeof l.content=="string"?l.content:JSON.stringify(l.content,null,2)).replace(/\\?`/g,"\\`").replace(/\\?\*/g,"\\*").replace(/\\?_/g,"\\_").replace(/\\?\[/g,"\\[").replace(/\\?\]/g,"\\]");r==="txt"?x=`${h}

${C}`:x=`# ${h}

${C}`}else{h=l.name||"Unknown Source";const B=l&&l.notebookId?l.notebookId:$,C=await new Promise((q,L)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){L(new Error("Chrome runtime is not available"));return}const ne=setTimeout(()=>{L(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_SOURCE_CONTENT_FOR_PREVIEW",data:{notebookId:B,sourceId:a,format:r}},V=>{if(clearTimeout(ne),chrome.runtime.lastError){const W=chrome.runtime.lastError.message;W&&W.includes("Receiving end does not exist")?L(new Error("Background script is not available. Please refresh the page and try again.")):L(new Error(W))}else q(V)})}catch(V){clearTimeout(ne),L(V)}}).catch(q=>(console.error("Kortex: Error fetching source content for preview:",q),{success:!1,message:q.message}));!C||!C.success?x=`Error loading content for ${h}: ${C?.message||"Unknown error"}`:x=C.content||""}const Y=`${h.replaceAll(/[<>:"/\\|?*]/g,"_")}.${r}`;return{name:h,content:x,format:r,filename:Y,mimeType:y}}));if(!I){console.log("Kortex: Modal was closed, aborting preview");return}const i=s.filter(a=>a!==null);if(i.length>0){O();const a=i[0];e({content:a.content,format:a.format,filename:a.filename,mimeType:a.mimeType},{files:i,onFileChange:(l,x)=>{console.log("Kortex: Switched to file:",x.name)}})}else{if(!I)return;alert(`Could not load ${t?"note":"source"} content for preview`),c.disabled=!1,c.textContent="Preview"}}catch(e){if(console.error("Kortex: Error showing preview:",e),!I)return;const t=e.message||"Unknown error";alert(`Error loading preview: ${t}. Please try again.`),c.disabled=!1,c.textContent="Preview"}}),g.addEventListener("click",async()=>{const n=Array.from(d.querySelectorAll('input[type="checkbox"]:checked')).map(e=>e.dataset.id);if(n.length===0)return;let r="md";if(N){const e=v.querySelector('input[name="kortex-format"]:checked');e&&(r=e.value)}ee?O():(d.innerHTML='<div class="kortex-modal-loading">Processing...</div>',g.disabled=!0),T&&await T(n,r,e=>{ee||(e.success?d.innerHTML=`<div class="kortex-modal-loading" style="color: ${o.primary};">${e.message||"Success!"}</div>`:d.innerHTML=`<div class="kortex-modal-error">${e.message||"Error occurred"}</div>`)}),g.disabled=!1,setTimeout(()=>G(P),2e3)});function O(){if(I=!1,k.style.animation="kortexModalFadeOut 0.3s ease-in",b.style.animation="kortexModalSlideDown 0.3s ease-in",!document.getElementById("kortex-download-modal-fadeout-styles")){const n=document.createElement("style");n.id="kortex-download-modal-fadeout-styles",n.textContent=`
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
      `,document.head.appendChild(n)}setTimeout(()=>{k.parentNode&&k.remove(),J&&J(),document.body.style.overflow=""},300)}const H=document.createElement("div");H.style.cssText="display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 24px;",c&&H.appendChild(c),H.appendChild(g),b.appendChild(A),b.appendChild(R),b.appendChild(S),b.appendChild(M),v&&b.appendChild(v),b.appendChild(d),b.appendChild(H),k.appendChild(D),k.appendChild(b),document.body.appendChild(k),document.body.style.overflow="hidden";try{let n=[];if(Array.isArray(j))n=j;else if(m==="download_sources"||m==="delete_sources"){const r=await new Promise((e,t)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){t(new Error("Chrome runtime is not available"));return}const s=setTimeout(()=>{t(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_NOTEBOOK_SOURCES",data:{notebookId:$}},i=>{if(clearTimeout(s),chrome.runtime.lastError){const a=chrome.runtime.lastError.message;a&&a.includes("Receiving end does not exist")?t(new Error("Background script is not available. Please refresh the page and try again.")):t(new Error(a))}else e(i)})}catch(i){clearTimeout(s),t(i)}}).catch(e=>(console.error("Kortex: Error loading sources:",e),{success:!1,message:e.message}));if(r&&r.success&&r.sources)n=r.sources;else{d.innerHTML=`<div class="kortex-modal-error">${r?.message||"Could not load sources."}</div>`;return}}else if(m==="download_notes"){const r=await new Promise((e,t)=>{if(!chrome||!chrome.runtime||!chrome.runtime.sendMessage){t(new Error("Chrome runtime is not available"));return}const s=setTimeout(()=>{t(new Error("Request timeout: Background script did not respond"))},3e4);try{chrome.runtime.sendMessage({type:"GET_GENERATED_CONTENT",data:{notebookId:$}},i=>{if(clearTimeout(s),chrome.runtime.lastError){const a=chrome.runtime.lastError.message;a&&a.includes("Receiving end does not exist")?t(new Error("Background script is not available. Please refresh the page and try again.")):t(new Error(a))}else e(i)})}catch(i){clearTimeout(s),t(i)}}).catch(e=>(console.error("Kortex: Error loading notes:",e),{success:!1,message:e.message}));if(r&&r.success&&r.notes)n=r.notes;else{d.innerHTML=`<div class="kortex-modal-error">${r?.message||"Could not load notes."}</div>`;return}}K=n,P=n,G(n)}catch(n){console.error("Kortex: Error loading modal data:",n),d.innerHTML='<div class="kortex-modal-error">Error loading data.</div>'}}export{ge as showDownloadModal};
