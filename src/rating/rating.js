// Rating Popup Handler
console.log('Kortex: rating.js script started loading')

// Import Firebase - will be used in init function
let app, getFunctions, httpsCallable

// Load Firebase module
import('../firebase.js').then(firebaseModule => {
  app = firebaseModule.app
  getFunctions = firebaseModule.getFunctions
  httpsCallable = firebaseModule.httpsCallable
  console.log('Kortex: Firebase module loaded successfully')
}).catch(error => {
  console.error('Kortex: Error loading Firebase module:', error)
})

// Initialize when DOM is ready (handles both cases: already loaded or loading)
const initRatingPopup = async () => {
  console.log('Kortex: Rating popup initialization started')
  console.log('Kortex: Document ready state:', document.readyState)
  console.log('Kortex: Document body:', document.body)
  
  // Wait a bit to ensure DOM is fully ready
  await new Promise(resolve => setTimeout(resolve, 100))
  
  const rateUsBtn = document.getElementById('rate-us-btn')
  const notNowBtn = document.getElementById('not-now-btn')

  console.log('Kortex: Button elements:', {
    rateUsBtn: rateUsBtn ? 'found' : 'NOT FOUND',
    notNowBtn: notNowBtn ? 'found' : 'NOT FOUND'
  })

  // Check if buttons exist
  if (!rateUsBtn || !notNowBtn) {
    console.error('Kortex: Rating popup buttons not found!', {
      rateUsBtn: !!rateUsBtn,
      notNowBtn: !!notNowBtn,
      allButtons: document.querySelectorAll('button').length,
      bodyHTML: document.body.innerHTML.substring(0, 200)
    })
    return
  }

  console.log('Kortex: All rating popup buttons found')

  // Chrome Web Store URL
  const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/kortex/hdapplggdhndkblofffknpmnnnnbncbn/reviews'

  // Firebase function to handle rating prompt response
  let handleRatingResponse = null
  if (app && getFunctions && httpsCallable) {
    try {
      const functions = getFunctions(app, 'us-central1')
      handleRatingResponse = httpsCallable(functions, 'handleRatingPromptResponse')
      console.log('Kortex: Firebase function initialized')
    } catch (error) {
      console.error('Kortex: Error initializing Firebase function:', error)
    }
  }

  // Helper function to handle button click
  const handleButtonClick = async (action) => {
    console.log(`Kortex: handleButtonClick called with action: ${action}`)
    try {
      // If "Rate Us", open Chrome Web Store first
      if (action === 'rate_us') {
        console.log('Kortex: Opening Chrome Web Store')
        chrome.tabs.create({
          url: CHROME_STORE_URL,
          active: true
        })
      }

      // Save the response to Firebase
      if (handleRatingResponse) {
        console.log(`Kortex: Saving rating response: ${action}`)
        await handleRatingResponse({ action })
        console.log(`Kortex: Rating prompt response saved: ${action}`)
      } else {
        console.warn('Kortex: handleRatingResponse not available, skipping Firebase save')
      }

      // Close popup
      console.log('Kortex: Closing popup window')
      window.close()
    } catch (error) {
      console.error('Kortex: Error in handleButtonClick:', error)
      console.error('Kortex: Error details:', {
        message: error.message,
        code: error.code,
        details: error.details,
        stack: error.stack
      })
      // Still close popup even if save fails
      window.close()
    }
  }

  // Test if buttons are clickable
  console.log('Kortex: Testing button clickability...')
  console.log('Kortex: rateUsBtn.style:', window.getComputedStyle(rateUsBtn))
  console.log('Kortex: rateUsBtn.disabled:', rateUsBtn.disabled)
  console.log('Kortex: rateUsBtn.onclick:', rateUsBtn.onclick)

  // Handle "Rate Us" button - use both onclick and addEventListener
  const rateUsHandler = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('Kortex: Rate Us button clicked (event listener)')
    handleButtonClick('rate_us')
  }
  rateUsBtn.onclick = rateUsHandler
  rateUsBtn.addEventListener('click', rateUsHandler, { capture: true })
  rateUsBtn.addEventListener('mousedown', () => console.log('Kortex: Rate Us button mousedown'))
  rateUsBtn.addEventListener('mouseup', () => console.log('Kortex: Rate Us button mouseup'))

  // Handle "Not Now" button
  const notNowHandler = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('Kortex: Not Now button clicked (event listener)')
    handleButtonClick('not_now')
  }
  notNowBtn.onclick = notNowHandler
  notNowBtn.addEventListener('click', notNowHandler, { capture: true })
  notNowBtn.addEventListener('mousedown', () => console.log('Kortex: Not Now button mousedown'))

  console.log('Kortex: Rating popup event listeners attached')
  console.log('Kortex: Button event listeners:', {
    rateUsBtn: rateUsBtn.onclick ? 'has onclick' : 'no onclick',
    notNowBtn: notNowBtn.onclick ? 'has onclick' : 'no onclick'
  })
}

// Run initialization
console.log('Kortex: Setting up initialization')
if (document.readyState === 'loading') {
  console.log('Kortex: Waiting for DOMContentLoaded')
  document.addEventListener('DOMContentLoaded', () => {
    console.log('Kortex: DOMContentLoaded fired')
    initRatingPopup()
  })
} else {
  console.log('Kortex: DOM already loaded, initializing immediately')
  // DOM already loaded
  initRatingPopup()
}
