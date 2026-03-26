import { API_BASE_URL } from "@/constants";

export const getKeyboards = async () => {
	const response = await fetch(`${API_BASE_URL}/keyboards`);

	return await response.json();
};
