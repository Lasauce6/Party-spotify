import React, { useEffect, useState } from "react";
import SpotifyWebApi from "spotify-web-api-js";
const spotifyApi = new SpotifyWebApi();

export default function NowPlaying() {
	const [track, setTrack] = useState(null);

	useEffect(() => {
		const fetchTrack = async () => {
			const data = await spotifyApi.getMyCurrentPlaybackState();
			setTrack(data.item);
		};
		fetchTrack();
		const interval = setInterval(fetchTrack, 5000);
		return () => clearInterval(interval);
	}, []);

	if (!track) return <div className="text-gray-400">Lecture en attente...</div>;

	return (
		<div className="flex items-center bg-card p-3 shadow-lg text-white mb-4 rounded hover:shadow-xl transition-shadow duration-300">
			<img
				src={track.album.images[0]?.url}
				className="w-16 h-16 rounded shadow-md transform hover:scale-105 transition-transform duration-300"
				alt=""
			/>
			<div className="ml-4">
				<div className="text-lg font-semibold">{track.name}</div>
				<div className="text-gray-400">{track.artists[0]?.name}</div>
			</div>
		</div>
	);
}

