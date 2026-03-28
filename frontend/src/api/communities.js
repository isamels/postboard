import axios from 'axios';

const API_BASE = 'http://localhost:65535/communities';

const api = axios.create({
  baseURL: API_BASE
});

const getCommunities = () => api.get(`${API_BASE}/`);

export { getCommunities };