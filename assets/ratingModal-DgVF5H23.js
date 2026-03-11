import{a as g,g as u,h as y}from"./firebase-B_7K6qLr.js";import"./config-BqJ-H_9b.js";const h="https://chromewebstore.google.com/detail/kortex/hdapplggdhndkblofffknpmnnnnbncbn/reviews";async function C(){const x=document.getElementById("kortex-rating-modal-host");x&&x.remove();const t=document.createElement("div");t.id="kortex-rating-modal-host",t.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: kortexRatingFadeIn 0.3s ease-out;
  `;const i=document.createElement("div");i.style.cssText=`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
  `,i.addEventListener("click",()=>{m()});const r=document.createElement("div");if(r.style.cssText=`
    position: relative;
    width: 90%;
    max-width: 500px;
    background: #ffffff;
    border-radius: 24px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    padding: 40px 32px;
    text-align: center;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    animation: kortexRatingSlideUp 0.3s ease-out;
    z-index: 100001;
  `,r.addEventListener("click",e=>e.stopPropagation()),!document.getElementById("kortex-rating-modal-styles")){const e=document.createElement("style");e.id="kortex-rating-modal-styles",e.textContent=`
      @keyframes kortexRatingFadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes kortexRatingSlideUp {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
      @keyframes kortexRatingPulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.1);
        }
      }
    `,document.head.appendChild(e)}const l=document.createElement("div");l.style.cssText=`
    font-size: 56px;
    margin-bottom: 16px;
    animation: kortexRatingPulse 2s ease-in-out infinite;
    line-height: 1;
  `,l.textContent="⭐";const d=document.createElement("h2");d.style.cssText=`
    font-size: 28px;
    font-weight: 800;
    color: #1e293b;
    margin: 0 0 12px 0;
    letter-spacing: -0.5px;
    line-height: 1.2;
  `,d.textContent="Enjoying Kortex?";const c=document.createElement("p");c.style.cssText=`
    font-size: 16px;
    color: #64748b;
    font-weight: 500;
    margin: 0 0 24px 0;
    line-height: 1.5;
  `,c.textContent="Help us grow with a 5-star rating on the Chrome Web Store!";const p=document.createElement("p");p.style.cssText=`
    font-size: 14px;
    color: #475569;
    font-weight: 400;
    margin: 0 0 32px 0;
    line-height: 1.6;
  `,p.textContent="Your feedback helps other users discover Kortex and motivates us to keep improving.";const s=document.createElement("div");s.style.cssText=`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `;const n=document.createElement("button");n.style.cssText=`
    padding: 16px 24px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: #ffffff;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.3);
    letter-spacing: 0.3px;
  `,n.textContent="⭐ Rate Us",n.addEventListener("mouseenter",()=>{n.style.transform="translateY(-2px)",n.style.boxShadow="0 12px 30px -5px rgba(16, 185, 129, 0.4)"}),n.addEventListener("mouseleave",()=>{n.style.transform="translateY(0)",n.style.boxShadow="0 10px 25px -5px rgba(16, 185, 129, 0.3)"});const a=document.createElement("button");a.style.cssText=`
    padding: 14px 24px;
    background: #f1f5f9;
    color: #475569;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  `,a.textContent="Not Now",a.addEventListener("mouseenter",()=>{a.style.background="#e2e8f0",a.style.borderColor="#cbd5e1"}),a.addEventListener("mouseleave",()=>{a.style.background="#f1f5f9",a.style.borderColor="#e2e8f0"});const m=async(e=null)=>{if(e)try{if(g&&u&&y){const o=u(g,"us-central1");await y(o,"handleRatingPromptResponse")({action:e}),console.log("Kortex: Rating response saved:",e)}}catch(o){console.error("Kortex: Error saving rating response:",o)}if(t.style.animation="kortexRatingFadeOut 0.3s ease-in",r.style.animation="kortexRatingSlideDown 0.3s ease-in",!document.getElementById("kortex-rating-modal-fadeout-styles")){const o=document.createElement("style");o.id="kortex-rating-modal-fadeout-styles",o.textContent=`
        @keyframes kortexRatingFadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes kortexRatingSlideDown {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(20px);
            opacity: 0;
          }
        }
      `,document.head.appendChild(o)}setTimeout(()=>{t.parentNode&&t.remove()},300)};n.addEventListener("click",async e=>{e.preventDefault(),e.stopPropagation();try{await chrome.runtime.sendMessage({type:"OPEN_TAB",url:h})}catch(o){console.warn("Kortex: Could not open tab via message, trying window.open:",o),window.open(h,"_blank")}await m("rate_us")}),a.addEventListener("click",async e=>{e.preventDefault(),e.stopPropagation(),await m("not_now")}),s.appendChild(n),s.appendChild(a),r.appendChild(l),r.appendChild(d),r.appendChild(c),r.appendChild(p),r.appendChild(s),t.appendChild(i),t.appendChild(r),document.body.appendChild(t);const b=document.body.style.overflow;document.body.style.overflow="hidden";const k=()=>{document.body.style.overflow=b};t._restoreScroll=k,new MutationObserver(e=>{e.forEach(o=>{o.removedNodes.length&&o.removedNodes.forEach(f=>{f===t&&t._restoreScroll&&t._restoreScroll()})})}).observe(document.body,{childList:!0})}export{C as showRatingModal};
