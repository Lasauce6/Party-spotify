import React, { useEffect, useState } from "react";
import SpotifyWebApi from "spotify-web-api-js";

const spotifyApi = new SpotifyWebApi();

export default function PartyModePlayer() {
	const [playerReady, setPlayerReady] = useState(false);
	const [currentTrack, setCurrentTrack] = useState(null);
	const [queue, setQueue] = useState([]);
	const [playlists, setPlaylists] = useState([]);
	const [lockedURI, setLockedURI] = useState(null);

	// Notifications
	const notify = (msg) => {
		alert(`🎉 PartyMode: ${msg}`);
	};

	useEffect(() => {
		const token = prompt("Enter your Spotify Premium OAuth token");
		spotifyApi.setAccessToken(token);

		// Récupérer playlists utilisateur
		spotifyApi.getUserPlaylists().then(res => setPlaylists(res.items));

		// Créer le player Web Playback
		const player = new window.Spotify.Player({
			name: "PartyMode Player",
			getOAuthToken: cb => cb(token)
		});

		player.addListener("ready", ({ device_id }) => {
			console.log("Player ready:", device_id);
			setPlayerReady(true);
		});

		player.addListener("player_state_changed", state => {
			if (!state) return;
			const track = state.track_window.current_track;
			setCurrentTrack(track);
			if (!lockedURI) setLockedURI(track.uri);
		});

		player.connect();
	}, []);

	const handleAddToQueue = async (trackUri) => {
		if (!lockedURI) return;
		try {
			await spotifyApi.addToQueue(trackUri);
			setQueue(prev => [...prev, trackUri]);
			notify("Track ajoutée à la queue !");
		} catch (err) {
			console.error("Erreur ajout à la queue:", err);
		}
	};

	return (
		<div>
			{playerReady ? (
				<>
					<h2>PartyMode actif 🎧</h2>
					{currentTrack && (
						<div>
							<strong>Lecture actuelle:</strong> {currentTrack.name} - {currentTrack.artists[0].name}
						</div>
					)}

					<h3>Queue actuelle :</h3>
					<ul>
						{queue.map(uri => <li key={uri}>{uri}</li>)}
					</ul>

					<h3>Playlists :</h3>
					{playlists.map(pl => (
						<div key={pl.id} style={{ marginTop: 10 }}>
							<strong>{pl.name}</strong>
							<button onClick={() => {
								spotifyApi.getPlaylistTracks(pl.id).then(res =>
									res.items.forEach(track => handleAddToQueue(track.track.uri))
								);
							}}>
								Ajouter tous les tracks à la queue
							</button>
						</div>
					))}

					{/* Exemple d’ajout individuel */}
					<div style={{ marginTop: 20 }}>
						<button onClick={() => handleAddToQueue("spotify:track:TRACK_ID_HERE")}>
							Ajouter piste à la queue
						</button>
					</div>
				</>
			) : (
					<p>Connexion au player...</p>
				)}
		</div>
	);
}

