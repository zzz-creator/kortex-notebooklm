import{F as x,x as m,g as y,h as f}from"./firebase-BrkwoYvO.js";const u=Object.freeze(Object.defineProperty({__proto__:null,FunctionsError:x,connectFunctionsEmulator:m,getFunctions:y,httpsCallable:f},Symbol.toStringTag,{value:"Module"}));async function h(e){if(document.getElementById("kortex-remote-message-modal"))return;const i=document.createElement("div");i.id="kortex-remote-message-modal",i.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 200000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: kortexFadeIn 0.3s ease-out;
  `;const p="kortex-remote-modal-styles";if(!document.getElementById(p)){const t=document.createElement("style");t.id=p,t.textContent=`
      @keyframes kortexFadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes kortexSlideUp { 
        from { opacity: 0; transform: translateY(20px); } 
        to { opacity: 1; transform: translateY(0); } 
      }
      @keyframes kortexFadeOut { from { opacity: 1; } to { opacity: 0; } }
      @keyframes kortexSlideDown { 
        from { opacity: 1; transform: translateY(0); } 
        to { opacity: 0; transform: translateY(20px); } 
      }
    `,document.head.appendChild(t)}const l=document.createElement("div");l.style.cssText=`
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
  `,l.onclick=()=>a(e.id);const n=document.createElement("div");if(n.style.cssText=`
    position: relative;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    border-radius: 24px;
    padding: 32px;
    max-width: 480px;
    width: 90%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(226, 232, 240, 0.6);
    animation: kortexSlideUp 0.3s ease-out;
    display: flex;
    flex-direction: column;
    text-align: center;
  `,e.imageUrl){const t=document.createElement("img");t.src=e.imageUrl,t.style.cssText=`
      width: 100%;
      height: 180px;
      object-fit: cover;
      border-radius: 12px;
      margin-bottom: 24px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `,n.appendChild(t)}else{const t=document.createElement("div");t.style.cssText="font-size: 48px; margin-bottom: 16px;",t.textContent=e.emoji||"📢",n.appendChild(t)}const d=document.createElement("h2");d.textContent=e.title||"Notification",d.style.cssText=`
    font-size: 28px;
    font-weight: 800;
    color: #1e293b;
    margin: 0 0 12px 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.2;
  `;const r=document.createElement("div");e.htmlBody?r.innerHTML=e.htmlBody:r.textContent=e.body||"",r.style.cssText=`
    font-size: 16px;
    color: #64748b;
    margin: 0 0 24px 0;
    line-height: 1.6;
    font-weight: 500;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;const s=document.createElement("div");if(s.style.cssText=`
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
  `,e.actionLink){const t=document.createElement("button");t.textContent=e.actionText||"Learn More",t.style.cssText=`
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      border: none;
      border-radius: 12px;
      padding: 14px 32px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
      flex: 1;
      min-width: 120px;
    `,t.onmouseenter=()=>{t.style.transform="scale(1.05)",t.style.boxShadow="0 6px 16px rgba(16, 185, 129, 0.4)"},t.onmouseleave=()=>{t.style.transform="scale(1)",t.style.boxShadow="0 4px 12px rgba(16, 185, 129, 0.3)"},t.onclick=()=>{window.open(e.actionLink,"_blank"),a(e.id)},s.appendChild(t)}const o=document.createElement("button");o.textContent=e.actionLink?"Close":"Got it!",o.style.cssText=`
    background: ${e.actionLink?"transparent":"linear-gradient(135deg, #10b981 0%, #059669 100%)"};
    color: ${e.actionLink?"#64748b":"white"};
    border: ${e.actionLink?"2px solid #e2e8f0":"none"};
    border-radius: 12px;
    padding: 14px 24px;
    font-size: 16px;
    font-weight: ${e.actionLink?"600":"700"};
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    box-shadow: ${e.actionLink?"none":"0 4px 12px rgba(16, 185, 129, 0.3)"};
    flex: ${e.actionLink?"0 1 auto":"1"};
    min-width: ${e.actionLink?"auto":"120px"};
  `,o.onmouseenter=()=>{e.actionLink?(o.style.background="#f8fafc",o.style.borderColor="#cbd5e1"):(o.style.transform="scale(1.05)",o.style.boxShadow="0 6px 16px rgba(16, 185, 129, 0.4)")},o.onmouseleave=()=>{e.actionLink?(o.style.background="transparent",o.style.borderColor="#e2e8f0"):(o.style.transform="scale(1)",o.style.boxShadow="0 4px 12px rgba(16, 185, 129, 0.3)")},o.onclick=()=>a(e.id),s.appendChild(o),n.appendChild(d),n.appendChild(r),n.appendChild(s),i.appendChild(l),i.appendChild(n),document.body.appendChild(i),document.body.style.overflow="hidden";async function a(t){i.style.animation="kortexFadeOut 0.3s ease-out forwards",n.style.animation="kortexSlideDown 0.3s ease-out forwards",setTimeout(async()=>{i.remove(),document.body.style.overflow="";try{const c=e.targetUserId;await chrome.runtime.sendMessage({type:"MARK_REMOTE_MESSAGE_SEEN",data:{messageId:t,userId:c,scopeKey:e.scopeKey}})}catch(c){console.warn("Error marking message as seen:",c)}},300)}}export{u as i,h as s};
