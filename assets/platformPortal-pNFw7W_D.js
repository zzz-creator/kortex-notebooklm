const e=[{name:"LinkedIn",icon:"💼",url:"https://www.linkedin.com/feed/",buttonSelector:'[id^="kortex-linkedin-archive-btn-"]',description:"Save LinkedIn posts to your NotebookLM workspace"},{name:"Twitter/X",icon:"🐦",url:"https://x.com/home",buttonSelector:"#kortex-x-btn, #kortex-x-btn-wrapper",description:"Archive tweets and threads to NotebookLM"},{name:"Reddit",icon:"🤖",url:"https://www.reddit.com/r/programming/",buttonSelector:"#kortex-reddit-archive-btn",description:"Save Reddit posts and discussions"},{name:"ChatGPT",icon:"💬",url:"https://chat.openai.com/",buttonSelector:"#archive-button",description:"Export ChatGPT conversations"},{name:"Claude",icon:"🤖",url:"https://claude.ai/chat",buttonSelector:"#archive-button",description:"Save Claude conversations"},{name:"Gemini",icon:"✨",url:"https://gemini.google.com/",buttonSelector:"#archive-button",description:"Archive Gemini chats"}];function o(){return`
    <div style="background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); border-radius: 8px; padding: 16px; margin: 16px 0; border-left: 4px solid #10b981;">
      <div style="display: flex; align-items: start; gap: 12px;">
        <div style="flex-shrink: 0; width: 40px; height: 40px; background: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <span style="font-size: 24px;">🎯</span>
        </div>
        <div style="flex: 1;">
          <div style="font-weight: 600; color: #065f46; margin-bottom: 8px; font-size: 14px;">Available Platforms:</div>
          <ul style="margin: 0; padding-left: 20px; color: #047857; font-size: 13px; line-height: 1.8;">
            ${e.map(t=>`<li style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
      <span style="font-size: 18px;">${t.icon}</span>
      <span style="font-weight: 500; color: #047857;">${t.name}</span>
    </li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `}export{e as PLATFORM_PORTALS,o as generatePlatformPortalHTML};
