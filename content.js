const supportedTypes = ["track", "album", "playlist", "artist"];

(function () {
  const pathParts = window.location.pathname.split("/").filter(Boolean);

  if (pathParts.length === 2) {
    const [type, id] = pathParts;

    if (supportedTypes.includes(type)) {
      const spotifyUri = `spotify:${type}:${id}`;
      window.location.href = spotifyUri;

      setTimeout(() => {
        window.close();
      }, 500);
    }
  }
  else {
    console.log("Invalid path parts. Path parts:" + pathParts);
  }
})();
