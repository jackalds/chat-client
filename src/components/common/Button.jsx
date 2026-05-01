function Button({ children, onClick, disabled = "", type = "button" }) {
	return (
		<button
			type={type}
			className="text-sm font-semibold text-white cursor-pointer border-2 border-sky-300 bg-sky-500 px-4 py-1 rounded-md hover:bg-sky-600 uppercase disabled:bg-gray-500 disabled:cursor-default disabled:border-gray-500"
			onClick={onClick}
			disabled={disabled}
		>
			{children}
		</button>
	);
}

export default Button;
