chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL('vj-hub.html');
  const [existing] = await chrome.tabs.query({ url });
  if (existing) {
    chrome.tabs.update(existing.id, { active: true });
    chrome.windows.update(existing.windowId, { focused: true });
  } else {
    chrome.tabs.create({ url });
  }
});
