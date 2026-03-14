chrome.action.onClicked.addListener(() => {
  chrome.sidePanel.open({ tabId: chrome.tabs.UNDEFINED })
})
