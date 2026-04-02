import { API_BASE_URL } from "@/constants";

const getCommunities = async () => {
	const response = await fetch(`${API_BASE_URL}/communities`);

	return await response.json();
};

const getCommunityById = async (id) => {
	const response = await fetch(`${API_BASE_URL}/communities/${id}`);

	return await response.json();
};

export { getCommunities, getCommunityById };
