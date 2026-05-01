function MessageUserSearchBar({ searchTerm, onSearchChange, onClear }) {
	return (
		<>
			<input
				id="search-users"
				type="search"
				name="search-users"
				value={searchTerm}
				placeholder="search users"
				className="bg-white p-4 w-full rounded-lg focus:outline-blue-500!"
				onChange={(e) => onSearchChange(e.target.value)}
			/>
			<button
				type="button"
				className="px-3 py-2 bg-red-400 rounded-md text-white font-semibold uppercase text-sm disabled:bg-gray-500/30 cursor-pointer disabled:cursor-default"
				disabled={searchTerm === ""}
				onClick={onClear}
			>
				Clear
			</button>
		</>
	);
}

export default MessageUserSearchBar;
