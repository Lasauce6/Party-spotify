import React, { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import PlaylistView from "./components/PlaylistView.jsx";
import NowPlaying from "./components/NowPlaying.jsx";
import QueueList from "./components/QueueList.jsx";

export default function App() {
	const [selectedPlaylist, setSelectedPlaylist] = useState(null);
	const [queue, setQueue] = useState([]);

	return (
		<div className="flex h-screen">
			<Sidebar setSelectedPlaylist={setSelectedPlaylist} />
			<div className="flex-grow p-6 flex flex-col">
				<NowPlaying />
				{selectedPlaylist && (
					<PlaylistView
						playlist={selectedPlaylist}
						queue={queue}
						setQueue={setQueue}
					/>
				)}
				<QueueList queue={queue} />
			</div>
		</div>
	);
}

