import React from "react";

export default function QueueList({ queue }) {
	return (
		<div className="mt-4 bg-card p-3 rounded flex-grow overflow-auto shadow-inner">
			<h3 className="text-accent font-bold mb-2">Queue</h3>
			<ul className="space-y-1">
				{queue.map(uri => (
					<li key={uri} className="text-white text-sm p-1 rounded hover:bg-gray-800">
						{uri}
					</li>
				))}
			</ul>
		</div>
	);
}

