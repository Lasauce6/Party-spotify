import React from "react";

export default function TrackCard({ track, onAddQueue }) {
	return (
		<div className="flex items-center p-2 rounded track-card">
			<img
				src={track.album.images[0]?.url}
				className="w-12 h-12 rounded shadow-lg"
				alt=""
			/>
			<div className="ml-3 flex-grow">
				<div className="text-white font-medium">{track.name}</div>
				<div className="text-gray-400 text-sm">
					{track.artists.map(a => a.name).join(", ")}
				</div>
			</div>
			<button
				className="bg-accent text-white px-3 py-1 rounded button-add"
				onClick={() => onAddQueue(track.uri)}
			>
				Add
			</button>
		</div>
	);
}

