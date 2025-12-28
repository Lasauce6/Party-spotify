import React, { useEffect, useState } from "react";
import SpotifyWebApi from "spotify-web-api-js";
const spotifyApi = new SpotifyWebApi();

export default function Sidebar({ setSelectedPlaylist }) {
	const [playlists, setPlaylists] = useState([]);

	useEffect(() => {
		const token = prompt("Enter your Spotify Premium OAuth token");
		spotifyApi.setAccessToken(token);

		spotifyApi.getUserPlaylists().then(res => setPlaylists(res.items));
	}, []);

	return (
		<div className="w-64 bg-card p-4 flex flex-col space-y-4">
			<h2 className="text-accent text-xl font-bold">PartyMode</h2>
			{playlists.map(pl => (
				<button
					key={pl.id}
					className="text-white text-left hover:text-accent"
					onClick={() => setSelectedPlaylist(pl)}
				>
					{pl.name}
				</button>
			))}
		</div>
	);
}
