// Runs in the page context (not the content-script isolated world)
// Detects NotebookLM batchexecute RPC mutations and notifies the content script via window.postMessage

(() => {
  if (window.__KORTEX_NOTEBOOKLM_NETWORK_HOOK_INSTALLED__) return
  window.__KORTEX_NOTEBOOKLM_NETWORK_HOOK_INSTALLED__ = true

  const MUTATION_RPC_IDS = new Set([
    'izAoDd', // add text/gdoc source
    'tGMBJ', // delete source
    'FLmJqe', // sync gdoc source
    'VUsiyb', // notebook summary (often refreshed on mutations)
    'rLM1Ne', // sources/status
    'wXbhsf' // list notebooks
  ])

  const parseNotebookIdFromSourcePath = (sourcePath) => {
    if (!sourcePath || typeof sourcePath !== 'string') return null
    const m = sourcePath.match(/\/notebook\/([0-9a-fA-F-]{10,})/)
    return m ? m[1] : null
  }

  const shouldNotify = (rpcids) => {
    if (!rpcids) return false
    const list = String(rpcids).split(',').map(s => s.trim()).filter(Boolean)
    return list.some(id => MUTATION_RPC_IDS.has(id))
  }

  const emit = (detail) => {
    try {
      window.postMessage({
        source: 'kortex',
        type: 'NOTEBOOKLM_RPC_MUTATION',
        detail
      }, '*')
    } catch (_) {}
  }

  const observeRequest = (url) => {
    try {
      const u = new URL(url, window.location.href)
      if (!u.hostname.includes('notebooklm.google.com')) return
      if (!u.pathname.includes('/_/LabsTailwindUi/data/batchexecute')) return

      const rpcids = u.searchParams.get('rpcids')
      if (!shouldNotify(rpcids)) return

      const sourcePath = u.searchParams.get('source-path') || ''
      const notebookId = parseNotebookIdFromSourcePath(sourcePath)

      emit({
        rpcids,
        sourcePath,
        notebookId,
        ts: Date.now()
      })
    } catch (_) {}
  }

  // Hook fetch
  const originalFetch = window.fetch
  if (typeof originalFetch === 'function') {
    window.fetch = function(input, init) {
      try {
        const url = typeof input === 'string' ? input : (input && input.url)
        if (url) observeRequest(url)
      } catch (_) {}
      return originalFetch.apply(this, arguments)
    }
  }

  // Hook XHR
  const XHROpen = XMLHttpRequest.prototype.open
  XMLHttpRequest.prototype.open = function(method, url) {
    try {
      if (url) observeRequest(url)
    } catch (_) {}
    return XHROpen.apply(this, arguments)
  }
})()
