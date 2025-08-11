chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.action === "openSpotify") {
    chrome.storage.local.get("spotifyPermissionGranted", (data) => {

        chrome.tabs.update(sender.tab.id, { url: message.spotifyUri });

      if (data.spotifyPermissionGranted) {
        setTimeout(() => {
          chrome.tabs.remove(sender.tab.id);
        }, 500);
      } else {
        chrome.storage.local.set({ spotifyPermissionGranted: true });
      }
    });
  }
});