import"./modulepreload-polyfill-B5Qt9EMX.js";import{s as C,c as I,b as q,d as S,e as b}from"./firebase-BrkwoYvO.js";import"./config-BqJ-H_9b.js";const L=[{id:"account-basic-after-payment",question:'Why is my account still showing the "Basic" tier after I paid for Pro/Lifetime?',answer:"This is the most frequent issue. Users often purchase using an email address that differs from the one they used to log into the extension. Solution: Ensure you are logged into the Kortex extension with the exact email address used during the payment process."},{id:"multiple-notebooklm-accounts",question:"Can I use Kortex with multiple NotebookLM accounts?",answer:"Yes. Your Kortex subscription is tied to your login email, but the extension is designed to detect and work with all NotebookLM accounts logged into your browser."},{id:"different-payment-email",question:"I used a different email for payment (e.g., PayPal or Work email); what should I do?",answer:"You must log in to Kortex using the email address that received the payment confirmation. If you need the subscription moved to a different address, contact support to have it manually transferred."},{id:"license-key-activation",question:"How do I activate my license key?",answer:'There is no license key required. The "Pro" or "Lifetime" status is automatically linked to your email address upon successful payment.'},{id:"tier-not-reflecting",question:"My tier isn't reflecting even though the email is correct. What now?",answer:"This can be caused by browser caching. Solution: Try signing out and signing back in. If that fails, close your browser completely for a few minutes before restarting."},{id:"download-extension",question:"Where can I download the extension?",answer:"You can install it directly from the Chrome Web Store at https://chromewebstore.google.com/detail/kortex-notebooklm/hdapplggdhndkblofffknpmnnnnbncbn"},{id:"data-secure",question:"Is my data secure?",answer:"Kortex only stores your prompts and tags to ensure they are accessible across all your devices. Note: Your actual chats, sources, and artifacts are NOT stored on Kortex servers."},{id:"duplicate-charge",question:"What if I was accidentally charged twice?",answer:"Contact support with your details. They can refund the duplicate payment and ensure your preferred email is set to the correct tier (e.g., Lifetime vs. Yearly)."},{id:"what-is-kortex",question:"What is Kortex?",answer:"Kortex is a Chrome extension that enhances your AI experience by allowing you to save prompts, export conversations to NotebookLM, and manage your AI interactions across multiple platforms including ChatGPT, Gemini, Claude, and Perplexity."},{id:"where-can-use",question:"Where can I use Kortex?",answer:"Kortex works with ChatGPT, Gemini, Claude, Perplexity, and NotebookLM. Simply visit any of these platforms and the extension will automatically activate."},{id:"save-prompts",question:"Can I save my favorite prompts to reuse later?",answer:"Absolutely! Kortex allows you to save your favorite prompts and conversations. Sign in with Google to sync your saved prompts across all your devices."},{id:"export-to-notebooklm",question:"How do I export to NotebookLM?",answer:"When you're on an AI platform, use the Kortex extension to export your conversation. You can export directly to NotebookLM or download as PDF, Markdown, or Text files."},{id:"cancel-subscription",question:"How do I cancel my subscription?",answer:'You can manage your subscription at any time by clicking the settings icon (⚙️) in the extension popup and selecting "Manage Subscription". This will take you to the customer portal where you can cancel or modify your subscription.'},{id:"multiple-devices",question:"Can I use Kortex on multiple devices?",answer:"Yes! When you sign in with Google, your Kortex data syncs across all devices where you're signed in. Your saved prompts, export history, and subscription status are all synced."},{id:"file-formats",question:"What file formats can I export to?",answer:"Kortex supports exporting to multiple formats: PDF (for documents), Markdown (for documentation), and Text (for plain text files). You can also export directly to NotebookLM for advanced analysis."}];document.addEventListener("DOMContentLoaded",()=>{const n=new URLSearchParams(window.location.search);n.get("notLoggedIn")==="true"&&M();const s=n.get("redirectToCheckout"),o=document.getElementById("google-signin-btn"),i=document.getElementById("email-login-form"),a=document.getElementById("signup-link"),e=document.getElementById("login-error"),f=document.getElementById("privacy-policy-checkbox");let m=!1,d=!1;const w=()=>{e.textContent="Please agree to the Privacy Policy to continue.",e.style.display="block",f&&f.focus()},h=()=>!!(f&&f.checked),y=()=>{const t=!h();if(o&&(o.classList.toggle("consent-disabled",t),o.setAttribute("aria-disabled",t?"true":"false")),i){const r=i.querySelector('button[type="submit"]');if(r){const u=!d&&t;r.classList.toggle("consent-disabled",u),r.setAttribute("aria-disabled",u?"true":"false")}}};f&&f.addEventListener("change",()=>{e.style.display="none",y()});const k=()=>{s?chrome.tabs.create({url:decodeURIComponent(s),active:!0}):chrome.tabs.create({url:"https://notebooklm.google.com"}),window.close()};o&&o.addEventListener("click",async()=>{if(e.style.display="none",!h()){w();return}o.disabled=!0,o.textContent="Signing in...";try{chrome.runtime.sendMessage({type:"SIGN_IN"},t=>{t&&t.success?k():(e.textContent=t?.error||"Sign-in failed. Please try again.",e.style.display="block",o.disabled=!1,o.innerHTML='<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google G" class="google-icon"/><span>Sign in with Google</span>',y())})}catch(t){e.textContent=t.message||"An error occurred. Please try again.",e.style.display="block",o.disabled=!1,o.innerHTML='<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google G" class="google-icon"/><span>Sign in with Google</span>',y()}});const v=document.getElementById("forgot-password-link");function x(){const t=i.querySelector('button[type="submit"]'),r=document.querySelector(".login-header h2"),u=document.getElementById("password").parentElement,g=document.querySelector(".form-actions");d?(r.textContent="Reset Password",t.textContent="Send Reset Link",u.style.display="none",g.style.display="none",a.textContent="Back to Sign In",e.style.display="none",document.getElementById("password").required=!1):m?(r.textContent="Create Account",t.textContent="Sign Up",u.style.display="block",g.style.display="none",a.textContent="Sign in",document.getElementById("password").required=!0):(r.textContent="Get Started",t.textContent="Sign In",u.style.display="block",g.style.display="flex",a.textContent="Sign up",document.getElementById("password").required=!0),y()}if(v&&v.addEventListener("click",t=>{t.preventDefault(),d=!0,m=!1,x()}),a&&a.addEventListener("click",t=>{t.preventDefault(),d?(d=!1,m=!1):m=!m,x()}),i){const t=i.querySelector('button[type="submit"]');t&&t.addEventListener("click",r=>{e.style.display="none",!d&&!h()&&(r.preventDefault(),w(),y())}),i.addEventListener("submit",async r=>{if(r.preventDefault(),e.style.display="none",!d&&!h()){w();return}const u=document.getElementById("email").value,g=document.getElementById("password").value,l=i.querySelector('button[type="submit"]');l.disabled=!0,d?l.textContent="Sending...":l.textContent=m?"Creating account...":"Signing in...";try{if(d){await C(b,u),e.style.display="block",e.style.background="#e8f5e9",e.style.color="#2e7d32",e.textContent="✅ Password reset email sent! Check your inbox.",l.disabled=!1,l.textContent="Send Reset Link";return}let c;if(m){if(c=await I(b,u,g),c.user){await q(c.user),e.style.display="block",e.style.background="#e8f5e9",e.style.color="#2e7d32",e.textContent="✅ Account created! Please check your email to verify your account before signing in. If you don't find the email in inbox please check spam folder.",l.disabled=!1,l.textContent="Sign Up",m=!1,d=!1,x();return}}else if(c=await S(b,u,g),c.user&&!c.user.emailVerified){await b.signOut(),e.style.display="block",e.style.background="#fff3cd",e.style.color="#856404",e.textContent="⚠️ Please verify your email address first. Check your inbox for the verification email.",l.disabled=!1,l.textContent="Sign In";return}c&&c.user?.emailVerified&&k()}catch(c){let p="An error occurred. Please try again.";switch(c.code){case"auth/user-not-found":p="No account found with this email.";break;case"auth/wrong-password":p="Incorrect password. Please try again.";break;case"auth/weak-password":p="Password should be at least 6 characters.";break;case"auth/invalid-email":p="Invalid email address.";break;case"auth/network-request-failed":p="Network error. Please check your connection.";break;case"auth/operation-not-allowed":p="Email/password authentication is not enabled. Please use Google Sign-In instead.";break;default:p=c.message||p}e.textContent=p,e.style.display="block",l.disabled=!1,l.textContent=m?"Sign Up":"Sign In",y()}})}y(),E(),P()});function E(){const n=document.getElementById("faqs-container");n&&(n.innerHTML=L.map(s=>`
    <div class="faq-item" aria-expanded="false">
      <button class="faq-question">
        <span>${s.question}</span>
        <svg class="faq-icon" viewBox="0 0 20 20" fill="none">
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="faq-answer">
        <p>${s.answer}</p>
      </div>
    </div>
  `).join(""))}function P(){document.querySelectorAll(".faq-question").forEach(s=>{s.addEventListener("click",()=>{const o=s.closest(".faq-item"),i=o.getAttribute("aria-expanded")==="true";document.querySelectorAll(".faq-item").forEach(a=>{a!==o&&a.setAttribute("aria-expanded","false")}),o.setAttribute("aria-expanded",!i)})})}function M(){const n=document.createElement("div");n.id="kortex-not-logged-in-notification",n.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.3s ease;
  `;const s=document.createElement("div");s.style.cssText=`
    background: white;
    border-radius: 12px;
    padding: 24px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    animation: slideUp 0.3s ease;
  `,s.innerHTML=`
    <div style="display: flex; align-items: center; margin-bottom: 16px;">
      <div style="width: 40px; height: 40px; border-radius: 50%; background: #fef3c7; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
        <span style="font-size: 24px;">⚠️</span>
      </div>
      <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1a1a1a;">You're Not Logged In</h3>
    </div>
    <p style="margin: 0 0 20px 0; color: #666; line-height: 1.5;">
      Please sign in to use Kortex features like exporting conversations, saving prompts, and creating source views.
    </p>
    <button id="kortex-notification-close" style="
      width: 100%;
      padding: 12px;
      background: #1967d2;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    ">Got it</button>
  `,n.appendChild(s),document.body.appendChild(n);const o=document.createElement("style");o.textContent=`
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    #kortex-notification-close:hover {
      background: #1557b0 !important;
    }
  `,document.head.appendChild(o);const i=s.querySelector("#kortex-notification-close");i.addEventListener("click",()=>{n.style.animation="fadeOut 0.3s ease",s.style.animation="slideDown 0.3s ease",setTimeout(()=>{n.remove(),o.remove()},300)}),n.addEventListener("click",e=>{e.target===n&&i.click()});const a=document.createElement("style");a.textContent=`
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    @keyframes slideDown {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(20px); opacity: 0; }
    }
  `,document.head.appendChild(a)}
