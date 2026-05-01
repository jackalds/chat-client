import { useCallback, useEffect, useState } from "react";
import MessageChatPanel from "../components/messages/MessageChatPanel";
import MessageSidebar from "../components/messages/MessageSidebar";
import { useAuth } from "../hooks/useAuth";
import { socket } from "../lib/socket";

function Messages() {
	const [searchTerm, setSearchTerm] = useState("");
	const [searchResults, setSearchResults] = useState([]);
	const [isLoadingMessages, setIsLoadingMessages] = useState(false);
	const [isLoadingConversation, setIsLoadingConversation] = useState(false);
	const [allConversations, setAllConversations] = useState([]);
	const [conversationIdsWithUpdates, setActiveConverstionIdsWithUpdates] =
		useState([]);
	const [selectedConversationId, setSelectedConversationId] = useState("");
	const [messages, setMessages] = useState(null);
	const [memberNames, setMemberNames] = useState([]);

	const auth = useAuth();
	const userId = auth?.user?.id;

	const handleSelectConversation = (conversationId) => {
		setActiveConverstionIdsWithUpdates((prev) =>
			prev.filter((id) => id !== conversationId)
		);
		setSelectedConversationId(conversationId);
	};

	const findConversation = useCallback(async (conversationId) => {
		// return if no conversation id
		if (conversationId === "" || !conversationId) return;

		try {
			// fetch conversation by id
			const response = await fetch(
				`http://localhost:5000/api/conversations/${encodeURIComponent(
					conversationId
				)}`
			);

			if (!response.ok) {
				throw new Error("Failed to fetch conversation");
			}

			const data = await response.json();

			// add response id to list of conversation ids that have updates
			setActiveConverstionIdsWithUpdates((prev) => [...prev, data._id]);

			// add conversation to list of all conversations if not already in the list
			setAllConversations((prev) =>
				prev.some((conversation) => conversation._id === data._id)
					? prev
					: [...prev, data]
			);
		} catch (error) {
			console.error("Error fetching conversations:", error);
		}
	}, []);

	const findOrCreateConversation = useCallback(async (members) => {
		// return if no members or less than 2 members
		if (!Array.isArray(members) || members.length < 2) return;

		try {
			// fetch conversation between members
			const response = await fetch(
				`http://localhost:5000/api/conversations/between/${encodeURIComponent(
					members
				)}`
			);

			if (!response.ok) {
				throw new Error("Failed to fetch conversation");
			}

			const data = await response.json();

			// set active conversation id
			setSelectedConversationId(data._id);
			// set member names for the active conversation
			setMemberNames(data.usernames || []);
			// add conversation to list of all conversations if not already in the list
			setAllConversations((prev) =>
				prev.some((conversation) => conversation._id === data._id)
					? prev
					: [...prev, data]
			);
			// remove conversation id from list if it's already there
			setActiveConverstionIdsWithUpdates((prev) =>
				prev.filter((id) => id !== data._id)
			);
		} catch (error) {
			console.error("Error fetching conversations:", error);
		}
	}, []);

	// listen for chat messages
	useEffect(() => {
		const handleChatMessage = (msg) => {
			console.log("handleChatMessage", msg);
			// return if no message
			if (!msg) return;

			// get incoming conversation id
			const incomingConversationId =
				msg.conversation_id ?? msg.conversationId;

			// return if incoming conversation id is not the active conversation id
			if (
				!incomingConversationId ||
				String(incomingConversationId) !==
					String(selectedConversationId)
			) {
				return;
			}

			// add message to list of messages
			setMessages((prev) => {
				return [...prev, msg];
			});
		};

		const handleConversationCreated = (members) => {
			// return if no members
			if (!members) return;
			// find conversation by members
			findConversation(members);
		};

		// listen for conversations or messages
		socket.on("conversation created", handleConversationCreated);
		socket.on("chat message", handleChatMessage);

		return () => {
			// remove listeners for conversations or messages
			socket.off("conversation created", handleConversationCreated);
			socket.off("chat message", handleChatMessage);
		};
	}, [selectedConversationId, findConversation]);

	// listen for joining or leaving a conversation
	useEffect(() => {
		if (!selectedConversationId) return;

		socket.emit("join conversation", selectedConversationId);

		return () => {
			socket.emit("leave conversation", selectedConversationId);
		};
	}, [selectedConversationId]);

	const startConversation = (recipientId) => {
		if (!userId || !recipientId) return;

		// find or create conversation by members
		findOrCreateConversation([userId, recipientId]);
	};

	const closeConversation = () => {
		setSelectedConversationId("");
		setMessages(null);
	};

	const handleSendMessage = async (conversationId, message) => {
		// return if message is empty or invalid
		if (!message) {
			console.warn("Message is empty.");
			return;
		}

		if (!userId || !conversationId) {
			console.warn("Missing sender or conversation id.");
			return;
		}

		try {
			// send message to server
			const response = await fetch(
				`http://localhost:5000/api/messages/${encodeURIComponent(
					conversationId
				)}`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						senderId: userId,
						content: message,
					}),
				}
			);

			if (!response.ok) {
				throw new Error("Failed to send message.");
			}

			const createdMessage = await response.json();
			// deduplicate message by id
			setMessages((prev) => {
				const id = createdMessage._id;
				if (id && prev.some((msg) => String(msg._id) === id))
					return prev;
				return [...prev, createdMessage];
			});
		} catch (error) {
			console.error("Error sending message:", error);
		}
	};

	const handleAddMemberToConversation = async (memberId) => {
		if (!selectedConversationId || !memberId) {
			console.warn("Missing conversation or member id.");
			return;
		}

		try {
			// add member to conversation
			const response = await fetch(
				`http://localhost:5000/api/conversations/${encodeURIComponent(
					selectedConversationId
				)}/members/${encodeURIComponent(memberId)}`,
				{ method: "PATCH" }
			);

			if (!response.ok) {
				throw new Error("Failed to add member to conversation.");
			}

			// Get updated member names and all conversations
			const [conversationResponse, allConversationsResponse] =
				await Promise.all([
					fetch(
						`http://localhost:5000/api/conversations/${encodeURIComponent(
							selectedConversationId
						)}`
					),
					fetch(
						`http://localhost:5000/api/conversations/user/${encodeURIComponent(
							userId
						)}`
					),
				]);

			if (conversationResponse.ok) {
				const conversationData = await conversationResponse.json();
				setMemberNames(conversationData.usernames || []);
			}

			if (allConversationsResponse.ok) {
				const allConversationsData =
					await allConversationsResponse.json();
				setAllConversations(allConversationsData);
			}
		} catch (error) {
			console.error("Error adding member to conversation:", error);
		}
	};

	// fetch all conversations for the user
	useEffect(() => {
		const fetchConversations = async () => {
			if (!userId) return;

			try {
				const response = await fetch(
					`http://localhost:5000/api/conversations/user/${encodeURIComponent(
						userId
					)}`
				);

				if (!response.ok) {
					throw new Error("Failed to fetch conversations");
				}

				const data = await response.json();
				setAllConversations(data);
			} catch (error) {
				console.error("Error fetching conversations:", error);
			}
		};
		fetchConversations();
	}, [userId]);

	// fetch messages + member names by conversation id
	useEffect(() => {
		const fetchConversationData = async () => {
			if (selectedConversationId === "") {
				setMessages(null);
				setMemberNames([]);
				return;
			}

			try {
				setIsLoadingConversation(true);

				// get messages and conversations
				const [messagesResponse, conversationResponse] =
					await Promise.all([
						fetch(
							`http://localhost:5000/api/messages/${encodeURIComponent(
								selectedConversationId
							)}`
						),
						fetch(
							`http://localhost:5000/api/conversations/${encodeURIComponent(
								selectedConversationId
							)}`
						),
					]);

				if (messagesResponse.ok) {
					const messageData = await messagesResponse.json();
					setMessages(messageData);
				} else {
					setMessages(null);
				}

				if (conversationResponse.ok) {
					const conversationData = await conversationResponse.json();
					setMemberNames(conversationData.usernames || []);
				} else {
					setMemberNames([]);
				}
			} catch (error) {
				console.error("Error fetching conversation data:", error);
			} finally {
				setIsLoadingConversation(false);
			}
		};
		fetchConversationData();
	}, [selectedConversationId]);

	// search for users
	useEffect(() => {
		const query = searchTerm.trim();

		// debounce search
		const timer = setTimeout(async () => {
			// return if query is less than 2 characters
			if (query.length <= 2) {
				setSearchResults([]);
				return;
			}

			try {
				setIsLoadingMessages(true);

				// get users by username
				const response = await fetch(
					`http://localhost:5000/api/users/${encodeURIComponent(
						query
					)}`
				);

				if (!response.ok) {
					setSearchResults([]);
					return;
				}

				const data = await response.json();
				setSearchResults(data);
			} catch {
				setSearchResults([]);
			} finally {
				setIsLoadingMessages(false);
			}
		}, 500);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	return (
		<section className="flex grow min-h-0 h-[calc(100dvh-64px)] overflow-hidden">
			<MessageSidebar
				isLoadingMessages={isLoadingMessages}
				searchTerm={searchTerm}
				searchResults={searchResults}
				userId={userId}
				allConversations={allConversations}
				selectedConversationId={selectedConversationId}
				conversationIdsWithUpdates={conversationIdsWithUpdates}
				memberNames={memberNames}
				conversationActive={selectedConversationId !== ""}
				onSearchChange={setSearchTerm}
				onClear={() => setSearchTerm("")}
				onStartConversation={startConversation}
				onSelectConversation={handleSelectConversation}
				onAddMember={handleAddMemberToConversation}
			/>
			<MessageChatPanel
				memberNames={memberNames}
				conversationId={selectedConversationId}
				messages={messages}
				closeConversation={closeConversation}
				onSendMessage={handleSendMessage}
				userId={userId}
				isLoadingConversation={isLoadingConversation}
			/>
		</section>
	);
}

export default Messages;
