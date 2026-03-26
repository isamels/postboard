import { API_BASE_URL } from "@/constants";

export const getCurations = async () => {
	const response = await fetch(`${API_BASE_URL}/curations`);

	return await response.json();
};
