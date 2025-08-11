chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.action === "openSpotify") {
    chrome.storage.local.get("spotifyPermissionGranted", (data) => {
      const firstRun = !data.spotifyPermissionGranted;

      const redirectUrl = chrome.runtime.getURL(
        `redirect.html?uri=${encodeURIComponent(message.spotifyUri)}`
      );

      chrome.tabs.update(sender.tab.id, { url: redirectUrl });

      if (!firstRun) {
        setTimeout(() => {
          chrome.tabs.remove(sender.tab.id);
        }, 500);
      } else {
        chrome.storage.local.set({ spotifyPermissionGranted: true });
      }
    });
  }
});