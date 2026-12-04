package model

kind: "PulzrEmbedPanel"
spec: close({
	// The page to show: https, or http://localhost while developing.
	url: string & =~"^(https://[^/?#]+|http://localhost([:/?#]|$))"
	// Keep the frame at this ratio within the card: "16 / 9" or "1.5". It fills the card unless set.
	aspectRatio?: string & =~"^ *[0-9]+(\\.[0-9]+)? *(/ *[0-9]+(\\.[0-9]+)? *)?$"
	// Let the page go full screen, autoplay and picture-in-picture. Default true.
	allowFullscreen?: bool | *true
	// Add theme=light or theme=dark to the URL, the dashboard's mode. Default true.
	theme?: bool | *true
})
