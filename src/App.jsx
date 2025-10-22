import React, { useState } from 'react';
import LandingPage from './page/user/LandingPage';
import Listing from './page/user/Listing';
import Order from './page/user/Order';
import './App.css';
import Navbar from './components/Navbar';
const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);

  console.log('🏠 App: Current view is', currentView);

  // Handle navigation between pages
  const handleNavigation = (destination) => {
    console.log('🏠 App: Navigation requested to', destination);
    setCurrentView(destination);
  };

  // Handle Get Started - goes to cars listing
  const handleGetStarted = () => {
    console.log('🏠 App: Get Started clicked, going to cars');
    setCurrentView('cars');
  };

  // Handle when a car is selected for ordering
  const handleOrder = (car) => {
    console.log('🏠 App: Car selected for order', car?.model);
    setSelectedCar(car);
    setCurrentView('orders');
  };

  // Handle back navigation from orders
  const handleBackFromOrder = () => {
    console.log('🏠 App: Back from orders, going to cars');
    setCurrentView('cars');
  };

  // Handle back navigation from listing
  const handleBackFromListing = () => {
    console.log('🏠 App: Back from listing, going to home');
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-pink-900">
      {/* Navbar is always visible */}
      <Navbar 
        onNavigate={handleNavigation}
        onGetStarted={handleGetStarted}
        currentView={currentView}
      />
      
      {/* Render the appropriate component based on currentView */}
      {currentView === 'home' && (
        <LandingPage 
          onExplore={() => {
            console.log('🏠 App: Explore clicked from LandingPage');
            setCurrentView('cars');
          }}
          onOrder={() => {
            console.log('🏠 App: Order clicked from LandingPage');
            setCurrentView('orders');
          }}
          onNavigate={handleNavigation}
        />
      )}
      
      {currentView === 'cars' && (
        <Listing 
          onOrder={handleOrder}
          onBack={handleBackFromListing}
        />
      )}
      
      {currentView === 'orders' && (
        <Order 
          car={selectedCar}
          onBack={handleBackFromOrder}
        />
      )}

      {/* Debug info */}
      <div className="fixed bottom-4 left-4 bg-black/80 text-white p-2 rounded-lg text-xs z-50">
        Current: {currentView} | Car: {selectedCar?.model || 'None'}
      </div>
    </div>
  );
};

export default App;