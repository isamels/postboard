import { API_BASE_URL } from "@/constants";

export const getCommunities = async () => {
	const response = await fetch(`${API_BASE_URL}/communities`);

	return await response.json();
};
