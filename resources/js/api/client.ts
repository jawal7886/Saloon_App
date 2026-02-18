import axios from 'axios';

// Vite injects import.meta.env at runtime; cast to any for TS safety in mixed setups
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const API_BASE = (import.meta as any)?.env?.VITE_API_URL?.replace(/\/$/, '') || '';
// Default to '/api' on same origin if VITE_API_URL not set
const baseURL = API_BASE || '/api';

// Export origin (without trailing /api) for assets like /storage images
export const apiOrigin = API_BASE ? API_BASE.replace(/\/?api$/, '') : '';
export const apiBaseUrl = baseURL;

export const api = axios.create({
	baseURL,
	headers: { 'Accept': 'application/json' }
});

export function setAuthToken(token: string | null) {
	if (token) {
		api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	} else {
		delete api.defaults.headers.common['Authorization'];
	}
}

// Auto-logout on 401 responses (optional callback plugged by AuthContext)
let onUnauthorized: (() => void) | null = null;
export function registerUnauthorizedHandler(handler: () => void) {
	onUnauthorized = handler;
}

api.interceptors.response.use(
	(response) => response,
	(error) => {
		// Don't trigger unauthorized handler for logout requests
		if (error?.response?.status === 401 && onUnauthorized && !error.config?.url?.includes('/auth/logout')) {
			onUnauthorized();
		}
		return Promise.reject(error);
	}
);


