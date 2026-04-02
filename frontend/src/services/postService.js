import { API_BASE_URL } from "@/constants";

const getOriginals = async () => {
	const response = await fetch(`${API_BASE_URL}/originals`);

	return await response.json();
};

const getReposts = async () => {
	const response = await fetch(`${API_BASE_URL}/reposts`);

	return await response.json();
};

const getOriginalById = async (id) => {
	const response = await fetch(`${API_BASE_URL}/originals/${id}`);

	return await response.json();
};

const getRepostById = async (id) => {
	const response = await fetch(`${API_BASE_URL}/reposts/${id}`);

	return await response.json();
};

const createOriginal = async (post) => {
	const response = await fetch(`${API_BASE_URL}/originals`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(post),
	});

	return await response.json();
};

const createRepost = async (post) => {
	const response = await fetch(`${API_BASE_URL}/reposts`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(post),
	});

	return await response.json();
};

const updateOriginal = async (id, post) => {
	const response = await fetch(`${API_BASE_URL}/originals/${id}`, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(post),
	});

	return await response.json();
};

const updateRepost = async (id, post) => {
	const response = await fetch(`${API_BASE_URL}/reposts/${id}`, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(post),
	});

	return await response.json();
};

const deleteOriginal = async (id) => {
	const response = await fetch(`${API_BASE_URL}/originals/${id}`, {
		method: "DELETE",
	});

	return await response.json();
};

const deleteRepost = async (id) => {
	const response = await fetch(`${API_BASE_URL}/reposts/${id}`, {
		method: "DELETE",
	});

	return await response.json();
};

const selectOriginals = async (query) => {
  const response = await fetch(`${API_BASE_URL}/originals/selection?query=${JSON.stringify(query)}`);

	return await response.json();
}

const selectReposts = async (query) => {
  const response = await fetch(`${API_BASE_URL}/reposts/selection?query=${JSON.stringify(query)}`);

	return await response.json();
}

const getTopPosters = async () => {
  const response = await fetch(`${API_BASE_URL}/originals/leaderboard`);

	return await response.json();
} 

export {
	createOriginal,
	createRepost,
	deleteOriginal,
	deleteRepost,
	getOriginalById,
	getOriginals,
	getRepostById,
	getReposts,
	updateOriginal,
	updateRepost,
  selectOriginals,
  selectReposts,
  getTopPosters
};
