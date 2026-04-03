import { API_BASE_URL } from "@/constants";

export const getMarketplaceItems = async () => {
	const response = await fetch(`${API_BASE_URL}/marketplace-items`);

	return await response.json();
};

export const getMarketplaceItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/marketplace-items/${id}`);

	return await response.json();
}

export const updateMarketplaceItem = async (id, item) => {
	const response = await fetch(`${API_BASE_URL}/marketplace-items/${id}`, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(item),
	});

	return await response.json();
};

export const deleteMarketplaceItem = async (id) => {
	const response = await fetch(`${API_BASE_URL}/marketplace-items/${id}`, {
		method: "DELETE",
  });

	return await response.json();
};

export const createMarketplaceItem = async (listing) => {
  const response = await fetch(`${API_BASE_URL}/marketplace-items`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(listing),
	});

	return await response.json();
}