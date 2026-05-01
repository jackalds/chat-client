import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function MessageUserListItem({
	user,
	currentUserId,
	selectedConversationId,
	onAddMember,
	onStartConversation,
	memberNames,
	conversationActive,
}) {
	if (!user || currentUserId === user._id) {
		return null;
	}

	if (memberNames.includes(user.username)) {
		return null;
	}

	return (
		<li className="flex items-center justify-start gap-4 bg-gray-200 p-4">
			<div className="font-extrabold text-amber-300 bg-amber-900 w-8 h-8 rounded-full flex items-center justify-center uppercase">
				{user.username.charAt(0)}
			</div>
			<div>{user.username}</div>
			<div className="ml-auto flex gap-1 items-center">
				{selectedConversationId !== "" && (
					<button
						type="button"
						className="px-3 py-2 bg-blue-400 rounded-md text-white font-bold uppercase text-sm disabled:bg-gray-500 ml-auto cursor-pointer"
						onClick={() => onAddMember(user._id)}
					>
						<FontAwesomeIcon icon={faPlus} />
					</button>
				)}
				{!conversationActive && (
					<button
						type="button"
						className="px-3 py-2 bg-blue-400 rounded-md text-white font-semibold uppercase text-sm disabled:bg-gray-500 cursor-pointer"
						onClick={() => onStartConversation(user._id)}
					>
						MSG
					</button>
				)}
			</div>
		</li>
	);
}

export default MessageUserListItem;
