const supportedTypes = ["track", "album", "playlist", "artist"];

(async function () {
  const pathParts = window.location.pathname.split("/").filter(Boolean);

  if (pathParts.length === 2) {
    const [type, id] = pathParts;

    if (supportedTypes.includes(type)) {
      chrome.runtime.sendMessage({
        action: "openSpotify",
        spotifyUri: `spotify:${type}:${id}`
      });
    }
  } else {
    console.log("Invalid path parts. Path parts:", pathParts);
  }
})();
