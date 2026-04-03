import { API_BASE_URL } from "@/constants";

export const getMarketplaceItems = async () => {
	const response = await fetch(`${API_BASE_URL}/marketplace-items`);

	return await response.json();
};

export const createListing = async (listing) => {
  const response = await fetch(`${API_BASE_URL}/marketplace-items`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(listing),
	});

	return await response.json();
}