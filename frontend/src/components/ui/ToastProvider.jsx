import React, { createContext, useContext, useMemo, useState } from "react";

const ToastContext = createContext({ addToast: () => {} });

export function useToast() {
	return useContext(ToastContext);
}

export default function ToastProvider({ children }) {
	const [toasts, setToasts] = useState([]);

	const addToast = ({ title, message, type = "info", timeoutMs = 3000 }) => {
		const id = Math.random().toString(36).slice(2);
		setToasts((prev) => [...prev, { id, title, message, type }]);
		setTimeout(() => {
			setToasts((prev) => prev.filter((t) => t.id !== id));
		}, timeoutMs);
	};

	const value = useMemo(() => ({ addToast }), []);

	const typeStyles = {
		info: "bg-blue-600",
		success: "bg-green-600",
		warning: "bg-yellow-600",
		error: "bg-red-600",
	};

	return (
		<ToastContext.Provider value={value}>
			{children}
			<div className="fixed top-4 right-4 z-50 space-y-2">
				{toasts.map((t) => (
					<div
						key={t.id}
						className={`text-white px-4 py-2 rounded shadow ${typeStyles[t.type] || typeStyles.info}`}
					>
						{t.title && <div className="font-semibold">{t.title}</div>}
						<div className="text-sm">{t.message}</div>
					</div>
				))}
			</div>
		</ToastContext.Provider>
	);
}


