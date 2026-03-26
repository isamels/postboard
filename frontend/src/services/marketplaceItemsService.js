import { API_BASE_URL } from "@/constants";

export const getMarketplaceItems = async () => {
	const response = await fetch(`${API_BASE_URL}/marketplace-items`);

	return await response.json();
};
