// Offscreen document script for PDF generation
// This receives messages from the background script to generate PDFs

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GENERATE_PDF') {
    // The HTML content is already loaded in this document
    // We just need to signal that it's ready for PDF generation
    sendResponse({ success: true });
  }
  return true;
});

