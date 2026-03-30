import { API_BASE_URL } from "@/constants";

const getAccountById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/accounts/${id}`);

  return await response.json();
};

export { getAccountById };