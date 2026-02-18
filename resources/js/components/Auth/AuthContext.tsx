import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, setAuthToken, registerUnauthorizedHandler } from '../../api/client';

type User = {
	id: number;
	name: string;
	email: string;
};

type AuthContextType = {
	user: User | null;
	token: string | null;
	loading: boolean;
	login: (email: string, password: string) => Promise<void>;
	signup: (name: string, email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function useLocalToken(): [string | null, (t: string | null) => void] {
	const [token, setTokenState] = useState<string | null>(() => localStorage.getItem('auth_token'));
	const set = useCallback((t: string | null) => {
		setTokenState(t);
		if (t) localStorage.setItem('auth_token', t); else localStorage.removeItem('auth_token');
		setAuthToken(t);
	}, []);
	return [token, set];
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const [token, setToken] = useLocalToken();

	// Hydrate user on boot if token exists
	useEffect(() => {
		setAuthToken(token);
		registerUnauthorizedHandler(() => {
			setToken(null);
			setUser(null);
		});
		(async () => {
			if (!token) { setLoading(false); return; }
			try {
				const res = await api.get('/auth/user');
				if (res.data?.success) setUser(res.data.data);
			} catch {
				setToken(null);
				setUser(null);
			} finally {
				setLoading(false);
			}
		})();
	}, [token, setToken]);

	const login = useCallback(async (email: string, password: string) => {
		const res = await api.post('/auth/login', { email, password });
		const t = res.data?.data?.token as string;
		if (t) setToken(t);
		setUser(res.data?.data?.user ?? null);
	}, [setToken]);

    const signup = useCallback(async (name: string, email: string, password: string) => {
        throw new Error('Registration is not available. Please contact the administrator.');
    }, []);

	const logout = useCallback(async () => {
		try { 
			await api.post('/auth/logout'); 
		} catch (error) {
			console.log('Logout API call failed, but continuing with local logout:', error);
		}
		// Always clear local state regardless of API response
		setToken(null);
		setUser(null);
	}, [setToken]);

	const value = useMemo(() => ({ user, token, loading, login, signup, logout }), [user, token, loading, login, signup, logout]);
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuth must be used within AuthProvider');
	return ctx;
}

