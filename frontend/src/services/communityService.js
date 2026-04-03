import { API_BASE_URL } from "@/constants";

const getCommunities = async () => {
	const response = await fetch(`${API_BASE_URL}/communities`);

	return await response.json();
};

const getCommunityById = async (id) => {
	const response = await fetch(`${API_BASE_URL}/communities/${id}`);

	return await response.json();
};

const createCommunity = async (community) => {
  const response = await fetch(`${API_BASE_URL}/communities`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(community),
	});

	return await response.json();
}

const updateCommunity = async (id, community) => {
	const response = await fetch(`${API_BASE_URL}/communities/${id}`, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(community),
	});

	return await response.json();
};

const deleteCommunity = async (id) => {
	const response = await fetch(`${API_BASE_URL}/communities/${id}`, {
		method: "DELETE",
	});

	return await response.json();
};

const joinCommunity = async (accountId, communityId) => {
  const response = await fetch(`${API_BASE_URL}/participants`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ accountId, communityId }),
	});

	return await response.json();
}

const leaveCommunity = async (accountId, communityId) => {
  const response = await fetch(`${API_BASE_URL}/participants`, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ accountId, communityId }),
	});

	return await response.json();
}

const checkJoined = async (accountId, communityId) => {
  const response = await fetch(`${API_BASE_URL}/participants?memberQuery=${JSON.stringify({ accountId, communityId })}`);

	return await response.json();
}

const getParticipants = async (communityId) => {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/participants`);

  return await response.json();
}

const getCommunitiesByAccount = async (accountId) => {
  const response = await fetch(`${API_BASE_URL}/participants/communities?account=${accountId}`);

  return await response.json();
}

const getActiveCommunities = async () => {
  const response = await fetch(`${API_BASE_URL}/communities/active`);

	return await response.json();
} 

const getTopContributors = async () => {
  const response = await fetch(`${API_BASE_URL}/communities/leaderboard`);

	return await response.json();
} 

export {
  getCommunities,
  getCommunityById,
  createCommunity,
  updateCommunity,
  deleteCommunity,
  joinCommunity,
  leaveCommunity,
  checkJoined,
  getParticipants,
  getCommunitiesByAccount,
  getActiveCommunities,
  getTopContributors
};
