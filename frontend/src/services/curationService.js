import { API_BASE_URL } from "@/constants";

export const getCurations = async () => {
	const response = await fetch(`${API_BASE_URL}/curations`);

	return await response.json();
};

export const getCurationById = async (curationId) => {
	const response = await fetch(`${API_BASE_URL}/curations/${curationId}`, {
		method: "GET",
	});

	return await response.json();
};

export const getCurationItemsById = async (curationId) => {
	const response = await fetch(
		`${API_BASE_URL}/curations/${curationId}/curation-items`,
		{
			method: "GET",
		}
	);

	return await response.json();
};
