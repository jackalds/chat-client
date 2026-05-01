import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function MessageComposer({ conversationId, onSendMessage }) {
	const [message, setMessage] = useState("");

	const handleMessageChange = (e) => {
		setMessage(e.target.value);
	};

	const handleSendMessage = () => {
		onSendMessage(conversationId, message);
		setMessage("");
	};

	const handleKeyDown = (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			handleSendMessage();
			setMessage("");
		}
	};
	return (
		<>
			<input
				type="text"
				placeholder="reply"
				className="bg-white p-4 w-full rounded-lg border-2 border-gray-200"
				value={message}
				onChange={handleMessageChange}
				onKeyDown={handleKeyDown}
			/>
			<button
				type="button"
				className="min-w-[60px] px-3 py-2 bg-blue-400 rounded-md text-white font-semibold uppercase text-sm disabled:bg-gray-300 disabled:cursor-default cursor-pointer"
				onClick={handleSendMessage}
				disabled={message.trim() === ""}
			>
				<FontAwesomeIcon icon={faPaperPlane} />
			</button>
		</>
	);
}

export default MessageComposer;
