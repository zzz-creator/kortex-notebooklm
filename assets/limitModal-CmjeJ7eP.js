import{FEATURE_LIMITS as x}from"./limits-RxtXPAQr.js";function h(){return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function k(e){return{background:e?"#1f1f1f":"#ffffff",surface:e?"#2d2d2d":"#f8fafc",text:e?"#e6e6e6":"#0f172a",textSecondary:e?"#9ca3af":"#64748b",textMuted:e?"#6b7280":"#94a3b8",border:e?"#404040":"#e2e8f0",primary:"#10b981",overlay:e?"rgba(0, 0, 0, 0.7)":"rgba(15, 23, 42, 0.5)",shadow:e?"0 20px 60px rgba(0, 0, 0, 0.5)":"0 20px 60px rgba(0, 0, 0, 0.3)",buttonSecondaryBg:e?"#2d2d2d":"#ffffff",buttonSecondaryHover:e?"#3d3d3d":"#f8fafc"}}function w({type:e="export",limit:c=e==="export"?x.export.basic:x.import.basic}){const y=h()==="dark",o=k(y),f=document.getElementById("kortex-limit-modal");f&&f.remove();const t=document.createElement("div");t.id="kortex-limit-modal",t.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${o.overlay};
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999999;
    animation: fadeIn 0.2s ease-out;
  `;const i=document.createElement("div");i.style.cssText=`
    background: ${o.background};
    border-radius: 16px;
    padding: 32px;
    max-width: 480px;
    width: calc(100% - 32px);
    box-shadow: ${o.shadow};
    animation: slideUp 0.3s ease-out;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: ${o.text};
  `;const m=e==="export"?"exports":e==="import"?"imports":e==="folders"?"folders":"notebooks",b=e==="export"?"export":e==="import"?"import":"create",s=o.text;let r="";e==="source_highlights"?r=`
      <strong style="color: ${s};">Source Highlighting</strong> lets you color-code your sources for quick visual organization.
      Upgrade to Pro to unlock this feature and keep your research effortlessly organized!
    `:e==="source_notes"?r=`
      <strong style="color: ${s};">Source Notes</strong> lets you add personal notes and annotations to any source.
      Upgrade to Pro to unlock this feature and capture your key takeaways!
    `:e==="folder"?r=`
      You've reached the limit of <strong style="color: ${s};">${c} folders</strong> for your account. 
      Upgrade to Pro to create unlimited folders and organize your knowledge usage without limits!
    `:e==="merge_notebooks"?r=`
      You've reached the limit of <strong style="color: ${s};">${c} merges</strong> on your plan.
      Upgrade to Pro to merge notebooks without limits.
    `:e==="notebook"?r=`
      Upgrade to Pro to create unlimited notebooks from sources and organize your knowledge usage without limits!
    `:r=`
      You've used all <strong style="color: ${s};">${c} ${m}</strong> for today. 
      Come back tomorrow to ${b} more files, or upgrade to Pro for unlimited ${m} and more premium features!
    `,i.innerHTML=`
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      #kortex-limit-modal * {
        box-sizing: border-box;
      }
    </style>
    
    <!-- Icon -->
    <div style="
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
    ">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    </div>

    <!-- Title -->
    <h2 style="
      margin: 0 0 12px;
      font-size: 22px;
      font-weight: 700;
      color: #0f172a;
      text-align: center;
      line-height: 1.3;
    ">${e==="source_highlights"||e==="source_notes"?"Pro Feature":e==="folder"?"Folder Limit Reached":e==="merge_notebooks"?"Merge Limit Reached":e==="notebook"?"Notebook Limit Reached":"Daily Limit Reached"}</h2>

    <!-- Description -->
    <p style="
      margin: 0 0 24px;
      font-size: 15px;
      color: #64748b;
      text-align: center;
      line-height: 1.6;
    ">
      ${r}
    </p>

    <!-- Buttons -->
    <div style="
      display: flex;
      gap: 12px;
      margin-top: 28px;
    ">
      <button id="kortex-limit-later" style="
        flex: 1;
        padding: 12px 20px;
        border: 1.5px solid ${o.border};
        background: ${o.buttonSecondaryBg};
        color: ${o.textSecondary};
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s;
        font-family: inherit;
      ">Maybe Later</button>
      
      <button id="kortex-limit-upgrade" style="
        flex: 1;
        padding: 12px 20px;
        border: none;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s;
        font-family: inherit;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
      ">Upgrade to Pro</button>
    </div>
  `,t.appendChild(i),document.body.appendChild(t);const n=i.querySelector("#kortex-limit-later"),a=i.querySelector("#kortex-limit-upgrade");n.addEventListener("mouseenter",()=>{n.style.borderColor=o.textMuted,n.style.background=o.buttonSecondaryHover}),n.addEventListener("mouseleave",()=>{n.style.borderColor=o.border,n.style.background=o.buttonSecondaryBg}),a.addEventListener("mouseenter",()=>{a.style.transform="translateY(-1px)",a.style.boxShadow="0 6px 16px rgba(16, 185, 129, 0.35)"}),a.addEventListener("mouseleave",()=>{a.style.transform="translateY(0)",a.style.boxShadow="0 4px 12px rgba(16, 185, 129, 0.25)"});const l=()=>{t.style.animation="fadeOut 0.2s ease-out",i.style.animation="slideDown 0.2s ease-out",setTimeout(()=>t.remove(),200)},g=document.createElement("style");g.textContent=`
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    @keyframes slideDown {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(20px); opacity: 0; }
    }
  `,document.head.appendChild(g),n.addEventListener("click",l),a.addEventListener("click",()=>{l();const d="https://kortex-notebooklm.com/?upgrade=true",u=new URL(d);u.searchParams.set("reason",`${e}_limit`),u.searchParams.set("feature",e),chrome.runtime.sendMessage({type:"OPEN_TAB",url:u.href})}),t.addEventListener("click",d=>{d.target===t&&l()});const p=d=>{d.key==="Escape"&&(l(),document.removeEventListener("keydown",p))};document.addEventListener("keydown",p)}export{w as showLimitModal};
