import MessageComposer from "./MessageComposer";

function MessageChatPanel({
	conversationId,
	messages,
	closeConversation,
	memberNames,
	onSendMessage,
	userId,
	isLoadingConversation,
}) {
	return (
		<div className="flex flex-col flex-1 min-h-0 p-4 overflow-hidden">
			{!conversationId && (
				<div className="flex flex-col flex-1 items-center justify-center">
					<p>No conversation selected</p>
				</div>
			)}

			{isLoadingConversation && (
				<div className="flex flex-col flex-1 items-center justify-center">
					<p>Loading conversation...</p>
				</div>
			)}

			{!isLoadingConversation && conversationId && messages && (
				<div className="flex flex-col flex-1 min-h-0">
					<div className="flex w-full items-center border-b border-gray-200 pb-4">
						{memberNames && memberNames.length > 0 && (
							<>
								<div className="flex flex-col gap-1 items-start">
									<p className="text-sm font-semibold pb-1">
										Conversation between:
									</p>
									<div className="flex gap-1">
										{memberNames.map((memberName) => (
											<div
												className="text-xs border border-gray-200 rounded-full flex py-0.5 px-2 items-center justify-center"
												key={memberName}
											>
												{memberName}
											</div>
										))}
									</div>
								</div>
							</>
						)}

						<button
							type="button"
							className="px-3 py-2 bg-red-400 rounded-md text-white font-semibold uppercase text-sm disabled:bg-gray-500 cursor-pointer ml-auto"
							onClick={closeConversation}
						>
							CLOSE
						</button>
					</div>

					<div className="flex flex-col gap-1 w-full flex-1 min-h-0 py-4 overflow-y-auto pr-1">
						{conversationId &&
							messages &&
							messages.length === 0 && (
								<div className="flex flex-col flex-1 items-center justify-center">
									<p>No messages yet.</p>
								</div>
							)}
						{messages.map((message, index) => (
							<div
								className={`flex gap-2 items-start ${
									message.sender_id === userId
										? "flex-row-reverse"
										: "flex-row"
								}`}
								key={message._id}
							>
								<div
									className={`text-sm py-1 px-2 rounded-full flex items-center justify-center 
									${
										message.sender_id === userId
											? "text-amber-300 bg-amber-900"
											: "text-green-300 bg-green-900"
									}
									${message.sender_id === messages[index - 1]?.sender_id ? "invisible " : ""}
									`}
								>
									{message.username}
								</div>
								<div className="flex flex-col gap-2">
									<div
										className={`bg-amber-100 py-1 px-3 rounded-md ${
											message.sender_id === userId
												? "bg-amber-100"
												: "bg-green-100"
										}`}
									>
										{message.content}
									</div>
								</div>
							</div>
						))}
					</div>
					<div className="flex gap-2">
						<MessageComposer
							conversationId={conversationId}
							onSendMessage={onSendMessage}
						/>
					</div>
				</div>
			)}
		</div>
	);
}

export default MessageChatPanel;
