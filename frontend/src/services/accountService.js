import { API_BASE_URL } from "@/constants";

const getAccountById = async (id) => {
	const response = await fetch(`${API_BASE_URL}/accounts/${id}`);

	return await response.json();
};

const createAccount = async (account) => {
	const response = await fetch(`${API_BASE_URL}/accounts`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(account),
	});

	return await response.json();
};

const authorize = async (account) => {
	const response = await fetch(`${API_BASE_URL}/accounts/authorize`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(account),
	});

	return await response.json();
};

export { getAccountById, createAccount, authorize };
