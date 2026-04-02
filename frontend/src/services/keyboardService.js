import { API_BASE_URL } from "@/constants";

const getKeyboards = async () => {
	const response = await fetch(`${API_BASE_URL}/keyboards`);

	return await response.json();
};

const projectKeyboards = async (columns) => {
    const response = await fetch(`${API_BASE_URL}/keyboards/projection?columns=${columns.join(",")}`);

	return await response.json();
}

const selectKeyboards = async (query) => {
    const response = await fetch(`${API_BASE_URL}/keyboards/selection?query=${JSON.stringify(query)}`);

	return await response.json();
}

const maxPriceByBrand = async () => {
    const response = await fetch(`${API_BASE_URL}/keyboards-stat/brand/max-price`);

    return await response.json();
}

const avgPriceByBrand = async () => {
    const response = await fetch(`${API_BASE_URL}/keyboards-stat/brand/avg-price`);

    return await response.json();
}

const sizeCount = async () => {
    const response = await fetch(`${API_BASE_URL}/keyboards-stat/sizes/count`);

    return await response.json();
}

const keyboardCountByCuration = async () => {
    const response = await fetch(`${API_BASE_URL}/keyboards-stat/curations/item-count`);

    return await response.json();
}

export {
    getKeyboards,
    projectKeyboards,
    selectKeyboards,
    maxPriceByBrand,
    avgPriceByBrand,
    sizeCount,
    keyboardCountByCuration
};