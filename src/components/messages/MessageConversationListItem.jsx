function MessageConversationListItem({
	selectedConversationId,
	conversation,
	onSelectConversation,
	conversationIdsWithUpdates,
}) {
	return (
		<li
			className={`flex items-center justify-start gap-1 cursor-pointer p-4 rounded ${
				selectedConversationId === conversation._id
					? "bg-green-100"
					: "bg-gray-200"
			}`}
			onClick={() => onSelectConversation(conversation._id)}
		>
			{conversation.usernames.map((username) => (
				<div
					className="bg-sky-400 text-white flex items-center justify-center text-sm px-3 py-1 rounded-full"
					key={username}
				>
					{username}
				</div>
			))}
			{conversationIdsWithUpdates.includes(conversation._id) &&
				conversation._id !== selectedConversationId && (
					<div className="ml-auto bg-green-400 text-white flex items-center justify-center w-3 h-3 rounded-full"></div>
				)}
		</li>
	);
}

export default MessageConversationListItem;
