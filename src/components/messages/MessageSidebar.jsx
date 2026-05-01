import MessageUserSearchBar from "./MessageUserSearchBar";
import MessageUserListItem from "./MessageUserListItem";
import MessageConversationListItem from "./MessageConversationListItem";

function MessageSidebar({
	isLoadingConversation,
	allConversations,
	userId,
	searchTerm,
	searchResults,
	selectedConversationId,
	onSearchChange,
	onClear,
	onSelectConversation,
	onAddMember,
	onStartConversation,
	conversationIdsWithUpdates,
	memberNames,
	conversationActive,
}) {
	return (
		<div className="bg-gray-300 flex flex-1 flex-col max-w-md items-start gap-4 p-4">
			<div className="flex w-full gap-2 mb-4">
				<MessageUserSearchBar
					searchTerm={searchTerm}
					onSearchChange={onSearchChange}
					onClear={onClear}
				/>
			</div>

			{isLoadingConversation && <p>Searching for matches....</p>}

			{!isLoadingConversation &&
			searchResults &&
			searchResults.length > 0 ? (
				<>
					<h1 className="">
						{selectedConversationId !== ""
							? "Add users to conversation"
							: "Users"}
					</h1>
					<ul className="w-full flex flex-col gap-0.5 justify-start p-0.5">
						{searchResults.map((res) => (
							<MessageUserListItem
								key={res._id}
								user={res}
								currentUserId={userId}
								selectedConversationId={selectedConversationId}
								onAddMember={onAddMember}
								onStartConversation={onStartConversation}
								memberNames={memberNames}
								conversationActive={conversationActive}
							/>
						))}
					</ul>
				</>
			) : allConversations && allConversations.length > 0 ? (
				<>
					<h1 className="">Conversations</h1>
					<ul className="w-full flex flex-col gap-0.5 justify-start p-0.5">
						{allConversations.map((conversation) => (
							<MessageConversationListItem
								key={conversation._id}
								currentUserId={userId}
								selectedConversationId={selectedConversationId}
								conversation={conversation}
								onSelectConversation={onSelectConversation}
								conversationIdsWithUpdates={
									conversationIdsWithUpdates
								}
							/>
						))}
					</ul>
				</>
			) : (
				<ul className="w-full flex flex-col gap-0.5 justify-start p-0.5">
					<li className="flex items-center justify-center gap-4 bg-gray-200 p-4">
						<div className="text-center">
							No conversations found
						</div>
					</li>
				</ul>
			)}
		</div>
	);
}

export default MessageSidebar;
