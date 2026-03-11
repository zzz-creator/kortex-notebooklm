import{_ as h}from"./preload-helper-BXl3LOEh.js";class f{constructor(){this.currentStep=0,this.steps=[],this.overlay=null,this.tooltip=null,this.isActive=!1}async start(e){if(this.isActive){console.warn("Kortex: Tour already active");return}this.steps=e,this.currentStep=0,this.isActive=!0,this.createOverlay(),this.createTooltip(),await this.showStep(0)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.id="kortex-onboarding-overlay",this.overlay.style.cssText=`
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.6);
      z-index: 999998;
      pointer-events: none;
      transition: opacity 0.3s ease;
    `,document.body.appendChild(this.overlay)}createTooltip(){this.tooltip=document.createElement("div"),this.tooltip.id="kortex-onboarding-tooltip",this.tooltip.style.cssText=`
      position: fixed;
      z-index: 999999;
      background: #ffffff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      max-width: 500px;
      width: 90%;
      max-width: min(500px, calc(100vw - 40px));
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      opacity: 0;
      transform: scale(0.95);
      transition: opacity 0.3s ease, transform 0.3s ease;
      pointer-events: auto;
    `,document.body.appendChild(this.tooltip)}async showStep(e){if(e<0||e>=this.steps.length){this.finish();return}const i=this.steps[e];if(this.currentStep=e,i.isInfoStep||!i.target){this.updateTooltip(i,null),i.isPlatformPortalStep?setTimeout(()=>{this.positionTooltipCenter(),setTimeout(()=>{this.tooltip.style.opacity="1",this.tooltip.style.transform="scale(1)"},50)},150):(this.positionTooltipCenter(),setTimeout(()=>{this.tooltip.style.opacity="1",this.tooltip.style.transform="scale(1)"},100));const o=document.getElementById("kortex-tour-highlight");o&&o.remove(),i.isPinStep&&setTimeout(()=>{this.showPinExtensionGuide()},150);return}const t=await this.waitForElement(i.target);if(!t){console.warn(`Kortex: Target element not found for step ${e}:`,i.target),this.next();return}this.updateTooltip(i,t),this.positionTooltip(t,i.position),this.highlightElement(t),setTimeout(()=>{this.tooltip.style.opacity="1",this.tooltip.style.transform="scale(1)"},100)}waitForElement(e,i=5e3){return new Promise(t=>{const o=document.querySelector(e);if(o){t(o);return}const n=new MutationObserver(()=>{const s=document.querySelector(e);s&&(n.disconnect(),t(s))});n.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>{n.disconnect(),t(null)},i)})}updateTooltip(e,i){const t=this.currentStep+1,o=this.steps.length;let n="";e.isPinStep&&(n=`
        <div style="background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); border-radius: 8px; padding: 16px; margin: 16px 0; border-left: 4px solid #10b981;">
          <div style="display: flex; align-items: start; gap: 12px;">
            <div style="flex-shrink: 0; width: 40px; height: 40px; background: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <span style="font-size: 24px;">🧩</span>
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 600; color: #065f46; margin-bottom: 8px; font-size: 14px;">Quick Steps:</div>
              <ol style="margin: 0; padding-left: 20px; color: #047857; font-size: 13px; line-height: 1.8;">
                <li>Look for the <strong>puzzle piece icon</strong> in your browser toolbar (top-right)</li>
                <li>Click it to open the extensions menu</li>
                <li>Find <strong>Kortex</strong> in the list</li>
                <li>Click the <strong>pin icon</strong> 📌 next to it</li>
              </ol>
            </div>
          </div>
        </div>
        <label style="display: flex; align-items: center; gap: 8px; margin: 16px 0; padding: 12px; background: #f8fafc; border-radius: 8px; cursor: pointer; transition: all 0.2s;" id="kortex-pin-checkbox-label">
          <input type="checkbox" id="kortex-pin-checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #10b981;">
          <span style="font-size: 14px; color: #475569;">I've pinned Kortex to my toolbar</span>
        </label>
      `);let s="";e.isPlatformPortalStep&&(s='<div id="kortex-platform-portal-placeholder">Loading platforms...</div>'),this.tooltip.innerHTML=`
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <span style="font-size: 12px; font-weight: 600; color: #10b981; text-transform: uppercase; letter-spacing: 0.5px;">
            Step ${t} of ${o}
          </span>
          <button id="kortex-tour-skip" style="background: none; border: none; color: #64748b; cursor: pointer; font-size: 14px; padding: 4px 8px;">
            Skip Tour
          </button>
        </div>
        <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1e293b;">
          ${e.title}
        </h3>
        <p style="margin: 0; font-size: 14px; color: #64748b; line-height: 1.5;">
          ${e.description}
        </p>
        ${s}
        ${n}
      </div>
      <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 20px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
        ${this.currentStep>0?`
          <button id="kortex-tour-back" style="padding: 10px 20px; border: 1px solid #e2e8f0; background: #ffffff; border-radius: 8px; font-size: 14px; font-weight: 500; color: #64748b; cursor: pointer; transition: all 0.2s;">
            Back
          </button>
        `:""}
        <button id="kortex-tour-next" style="padding: 10px 20px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border: none; border-radius: 8px; font-size: 14px; font-weight: 500; color: #ffffff; cursor: pointer; transition: all 0.2s;">
          ${this.currentStep===this.steps.length-1?"Finish":"Next"}
        </button>
      </div>
    `;const r=this.tooltip.querySelector("#kortex-tour-skip"),a=this.tooltip.querySelector("#kortex-tour-back"),p=this.tooltip.querySelector("#kortex-tour-next");if(r&&(r.addEventListener("click",()=>this.skip()),r.addEventListener("mouseenter",()=>{r.style.color="#1e293b"}),r.addEventListener("mouseleave",()=>{r.style.color="#64748b"})),a&&(a.addEventListener("click",()=>this.previous()),a.addEventListener("mouseenter",()=>{a.style.borderColor="#10b981",a.style.color="#10b981"}),a.addEventListener("mouseleave",()=>{a.style.borderColor="#e2e8f0",a.style.color="#64748b"})),p&&(p.addEventListener("click",()=>this.next()),p.addEventListener("mouseenter",()=>{p.style.transform="translateY(-1px)",p.style.boxShadow="0 4px 12px rgba(16, 185, 129, 0.3)"}),p.addEventListener("mouseleave",()=>{p.style.transform="translateY(0)",p.style.boxShadow="none"})),e.isPinStep){const d=this.tooltip.querySelector("#kortex-pin-checkbox"),l=this.tooltip.querySelector("#kortex-pin-checkbox-label");d&&l&&(l.addEventListener("mouseenter",()=>{l.style.background="#f1f5f9",l.style.transform="translateX(4px)"}),l.addEventListener("mouseleave",()=>{l.style.background="#f8fafc",l.style.transform="translateX(0)"}),d.addEventListener("change",()=>{d.checked?(l.style.background="#ecfdf5",l.style.borderLeft="3px solid #10b981"):(l.style.background="#f8fafc",l.style.borderLeft="none")}))}if(e.isPlatformPortalStep){const d=this.tooltip.querySelector("#kortex-platform-portal-placeholder");d&&h(async()=>{const{generatePlatformPortalHTML:l}=await import("./platformPortal-pNFw7W_D.js");return{generatePlatformPortalHTML:l}},[]).then(({generatePlatformPortalHTML:l})=>{d.outerHTML=l(),setTimeout(()=>{this.positionTooltipCenter(),this.tooltip.style.opacity="1",this.tooltip.style.transform="scale(1)"},50)}).catch(l=>{console.error("Kortex: Error loading platform portal:",l),d.textContent="Error loading platforms. Please try again later.",setTimeout(()=>{this.positionTooltipCenter(),this.tooltip.style.opacity="1",this.tooltip.style.transform="scale(1)"},50)})}}positionTooltipCenter(){this.tooltip.style.opacity="0",this.tooltip.style.visibility="hidden",this.tooltip.style.display="block";const e=this.tooltip.getBoundingClientRect(),i=window.innerWidth,t=window.innerHeight;let o=(t-e.height)/2,n=(i-e.width)/2;const s=20;if(o=Math.max(s,Math.min(o,t-e.height-s)),n=Math.max(s,Math.min(n,i-e.width-s)),this.steps[this.currentStep].isPlatformPortalStep){const a=t-s*2;this.tooltip.style.maxHeight=`${a}px`,this.tooltip.style.overflowY="auto",this.tooltip.style.overflowX="hidden";const p=this.tooltip.getBoundingClientRect();o=(t-p.height)/2,o=Math.max(s,Math.min(o,t-p.height-s))}this.tooltip.style.top=`${o+window.scrollY}px`,this.tooltip.style.left=`${n+window.scrollX}px`,this.tooltip.style.visibility="visible"}showPinExtensionGuide(){const e=document.getElementById("kortex-pin-extension-guide");e&&e.remove();const i=document.getElementById("kortex-pin-guide-styles");i&&i.remove(),this.pinGuide=null,this.pinGuideResizeHandler&&(window.removeEventListener("resize",this.pinGuideResizeHandler),this.pinGuideResizeHandler=null)}positionTooltip(e,i="auto"){const t=e.getBoundingClientRect(),o=this.tooltip.getBoundingClientRect(),n=16;let s=0,r=0;i==="auto"||i==="bottom"?(s=t.bottom+n,r=t.left+t.width/2-o.width/2,s+o.height>window.innerHeight&&(s=t.top-o.height-n)):i==="top"?(s=t.top-o.height-n,r=t.left+t.width/2-o.width/2):i==="left"?(s=t.top+t.height/2-o.height/2,r=t.left-o.width-n):i==="right"&&(s=t.top+t.height/2-o.height/2,r=t.right+n),r<n&&(r=n),r+o.width>window.innerWidth-n&&(r=window.innerWidth-o.width-n),s<n&&(s=n),s+o.height>window.innerHeight-n&&(s=window.innerHeight-o.height-n),this.tooltip.style.top=`${s}px`,this.tooltip.style.left=`${r}px`}highlightElement(e){const i=e.getBoundingClientRect(),t=8,o=`
      position: fixed;
      top: ${i.top-t}px;
      left: ${i.left-t}px;
      width: ${i.width+t*2}px;
      height: ${i.height+t*2}px;
      border: 3px solid #10b981;
      border-radius: 8px;
      box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.6), 0 0 20px rgba(16, 185, 129, 0.5);
      z-index: 999997;
      pointer-events: none;
      transition: all 0.3s ease;
    `,n=document.getElementById("kortex-tour-highlight");n&&n.remove();const s=document.createElement("div");s.id="kortex-tour-highlight",s.style.cssText=o,document.body.appendChild(s)}next(){this.pinGuide&&(this.pinGuideResizeHandler&&(window.removeEventListener("resize",this.pinGuideResizeHandler),this.pinGuideResizeHandler=null),this.pinGuide.parentNode&&this.pinGuide.parentNode.removeChild(this.pinGuide),this.pinGuide=null),this.tooltip.style.opacity="0",this.tooltip.style.transform="scale(0.95)",setTimeout(()=>{this.showStep(this.currentStep+1)},300)}previous(){this.tooltip.style.opacity="0",this.tooltip.style.transform="scale(0.95)",setTimeout(()=>{this.showStep(this.currentStep-1)},300)}skip(){this.finish()}finish(){this.isActive=!1,this.tooltip&&(this.tooltip.style.opacity="0",this.tooltip.style.transform="scale(0.95)",setTimeout(()=>{this.tooltip&&this.tooltip.parentNode&&this.tooltip.parentNode.removeChild(this.tooltip)},300)),this.overlay&&(this.overlay.style.opacity="0",setTimeout(()=>{this.overlay&&this.overlay.parentNode&&this.overlay.parentNode.removeChild(this.overlay)},300));const e=document.getElementById("kortex-tour-highlight");e&&(e.style.opacity="0",setTimeout(()=>{e.parentNode&&e.parentNode.removeChild(e)},300)),this.pinGuide&&(this.pinGuideResizeHandler&&(window.removeEventListener("resize",this.pinGuideResizeHandler),this.pinGuideResizeHandler=null),this.pinGuide.style.opacity="0",setTimeout(()=>{this.pinGuide&&this.pinGuide.parentNode&&this.pinGuide.parentNode.removeChild(this.pinGuide)},300)),h(async()=>{const{markOnboardingCompleted:i,markNotebookOnboardingCompleted:t}=await import("./onboarding-DHgGDPF6.js");return{markOnboardingCompleted:i,markNotebookOnboardingCompleted:t}},[]).then(({markOnboardingCompleted:i,markNotebookOnboardingCompleted:t})=>{i(),t()})}}export{f as OnboardingTour};
