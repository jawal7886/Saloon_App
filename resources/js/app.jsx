import './bootstrap';
import '../css/app.css';

import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Services from './components/services';
import Contact from './components/contact';
import AboutUs from './components/AboutUs';
import Gallery from './components/gallery';
import Pricing from './components/pricing';
import Booking from './components/booking/booking';
import LoginModal from './components/Auth/login';
import SignupModal from './components/Auth/signup';
import Admin from './components/Admin/Admin';
import Notification from './components/Notification';
import { AuthProvider, useAuth } from './components/Auth/AuthContext';

function AppInner() {
	const { user, loading } = useAuth();
	const [loginOpen, setLoginOpen] = useState(false);
	const [bookingOpen, setBookingOpen] = useState(false);
	const [loggedIn, setLoggedIn] = useState(false);
	const [currentView, setCurrentView] = useState(() =>
		window.location.pathname.startsWith('/admin') ? 'admin' : 'home'
	);
	const [notification, setNotification] = useState({ message: '', type: 'success', isVisible: false });
	const [salon, setSalon] = useState(null);
	const pendingBookingRef = useRef(null);

	useEffect(() => { setLoggedIn(!!user); }, [user]);

	useEffect(() => {
		fetch('/salons')
			.then(res => res.json())
			.then(data => {
				if (data && data.length > 0) {
					const s = data[0];
					setSalon({
						name: s.name,
						tagLine: s.tag_line,
						logo: s.logo,
						background_image: s.background_image,
						phone1: s.phone1,
						phone2: s.phone2,
						email1: s.email1,
						email2: s.email2,
						address: s.address,
					});
				}
			});
	}, []);

	const handleLoginOpen = () => setLoginOpen(true);
	const handleLoginClose = () => setLoginOpen(false);
	const handleBookingOpen = () => setBookingOpen(true);
	const handleBookingClose = () => setBookingOpen(false);

	const showNotification = (message, type = 'success') => {
		setNotification({ message, type, isVisible: true });
	};
	const hideNotification = () => {
		setNotification(prev => ({ ...prev, isVisible: false }));
	};

	const handleLoginSubmit = () => {
		setLoginOpen(false);
		showNotification('Welcome back! You have successfully logged in.', 'success');
		if (pendingBookingRef.current) {
			pendingBookingRef.current();
			pendingBookingRef.current = null;
		}
	};


	const allowAction = (action) => { if (typeof action === 'function') action(); };

	const handleLoginAndBook = (bookingAction) => {
		setLoginOpen(true);
		pendingBookingRef.current = bookingAction;
	};

	const handleAdminClick = () => {
		if (!user) {
			setLoginOpen(true);
			return;
		}
		if (window.location.pathname !== '/admin') {
			window.history.pushState({}, '', '/admin');
		}
		setCurrentView('admin');
	};

	const handleBackToHome = () => {
		if (window.location.pathname !== '/') {
			window.history.pushState({}, '', '/');
		}
		setCurrentView('home');
	};

	useEffect(() => {
		const onPopState = () => {
			const wantsAdmin = window.location.pathname.startsWith('/admin');
			if (wantsAdmin && !user) {
				setLoginOpen(true);
				setCurrentView('home');
				return;
			}
			setCurrentView(wantsAdmin ? 'admin' : 'home');
		};
		window.addEventListener('popstate', onPopState);
		return () => window.removeEventListener('popstate', onPopState);
	}, [user]);

	if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

	return (
		<div className="min-h-screen bg-gray-100 flex flex-col">
			{currentView === 'home' ? (
				<>
					<Header salon={salon} onLoginClick={handleLoginOpen} onBookingClick={handleBookingOpen} onAdminClick={handleAdminClick} />
					<Hero salon={salon} onBookingClick={handleBookingOpen} />
					<Services onRequireLogin={allowAction} isLoggedIn={loggedIn} />
					<Pricing onRequireLogin={allowAction} isLoggedIn={loggedIn} />
					<AboutUs />
					<Gallery />
					<Contact />
					<Footer onAdminClick={handleAdminClick} />
					<LoginModal isOpen={loginOpen} onClose={handleLoginClose} onSubmit={handleLoginSubmit} />
					<Booking isOpen={bookingOpen} onClose={handleBookingClose} onRequireLogin={allowAction} isLoggedIn={loggedIn} onLoginAndBook={handleLoginAndBook} />
					<Notification 
						message={notification.message}
						type={notification.type}
						isVisible={notification.isVisible}
						onClose={hideNotification}
					/>
				</>
			) : (
				<Admin onBack={handleBackToHome} />
			)}
		</div>
	);
}

function App() {
	return (
		<AuthProvider>
			<AppInner />
		</AuthProvider>
	);
}

export default App;

const domNode = document.getElementById('app');
if (domNode) {
	const root = createRoot(domNode);
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	);
}