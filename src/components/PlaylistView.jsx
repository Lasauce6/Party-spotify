import React, { useEffect, useState } from "react";
import SpotifyWebApi from "spotify-web-api-js";
import TrackCard from "./TrackCard.jsx";

const spotifyApi = new SpotifyWebApi();

export default function PlaylistView({ playlist, queue, setQueue }) {
	const [tracks, setTracks] = useState([]);

	useEffect(() => {
		spotifyApi.getPlaylistTracks(playlist.id).then(res => setTracks(res.items));
	}, [playlist]);

	const handleAddQueue = (uri) => {
		spotifyApi.addToQueue(uri).then(() => {
			setQueue(prev => [...prev, uri]);
		});
	};

	return (
		<div className="flex-grow overflow-auto mt-4 space-y-1 pr-2">
			{tracks.map(item => (
				<TrackCard
					key={item.track.id}
					track={item.track}
					onAddQueue={handleAddQueue}
				/>
			))}
		</div>
	);
}

