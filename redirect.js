const params = new URLSearchParams(location.search);
const spotifyUri = params.get("uri");
if (spotifyUri) {
  location.href = spotifyUri;
}