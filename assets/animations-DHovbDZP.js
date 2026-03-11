function o(e,t){for(const r in t)e.style[r]=t[r]}function s(){return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function a(e){if(e.selectors?.CONVERSATION_TITLE){const t=document.querySelector(e.selectors.CONVERSATION_TITLE);if(t){if(t.tagName.toLowerCase()==="input")return t.value.trim();const r=t.cloneNode(!0),n=r.querySelector(".conversation-title-cover");return n&&n.remove(),r.innerText.trim()}}return document.title}if(!document.getElementById("kortex-button-styles")){const e=document.createElement("style");e.id="kortex-button-styles",e.textContent=`
    @keyframes kortex-spin {
      to { transform: rotate(360deg); }
    }
    @keyframes kortex-shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
      20%, 40%, 60%, 80% { transform: translateX(4px); }
    }
  `,document.head.appendChild(e)}export{o as a,a as b,s as g};
