function s(e,t){for(const r in t)e.style[r]=t[r]}function a(){return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function i(e,t){if(e.shadowRoot){const r=e.shadowRoot.querySelector(t);if(r)return r}return e.querySelector(t)}function c(e,t){const r=t.toLowerCase(),n=e.toLowerCase().trim().split(/\s+/).filter(o=>o.length>0);return n.length===0?!0:n.some(o=>r.includes(o))}function l(e){if(e.selectors?.CONVERSATION_TITLE){const t=document.querySelector(e.selectors.CONVERSATION_TITLE);if(t){if(t.tagName.toLowerCase()==="input")return t.value.trim();const r=t.cloneNode(!0),n=r.querySelector(".conversation-title-cover");return n&&n.remove(),r.innerText.trim()}}return document.title}function u(e,t=null){return new Promise((r,n)=>{chrome.runtime.sendMessage({type:e,data:t},o=>{if(chrome.runtime.lastError)return n(new Error(chrome.runtime.lastError.message));r(o)})})}if(!document.getElementById("kortex-button-styles")){const e=document.createElement("style");e.id="kortex-button-styles",e.textContent=`
    @keyframes kortex-spin {
      to { transform: rotate(360deg); }
    }
    @keyframes kortex-shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
      20%, 40%, 60%, 80% { transform: translateX(4px); }
    }
  `,document.head.appendChild(e)}export{s as a,l as b,i as f,a as g,c as m,u as s};
