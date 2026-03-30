import { API_BASE_URL } from "@/constants";

const getOriginals = async () => {
  const response = await fetch(`${API_BASE_URL}/originals`);

  return await response.json();
};

const getReposts = async () => {
  const response = await fetch(`${API_BASE_URL}/reposts`);

  return await response.json();
}

const getOriginalById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/originals/${id}`);

  return await response.json();
}

export { getOriginals, getReposts, getOriginalById };