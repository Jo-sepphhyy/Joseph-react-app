import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const carsPerPage = 9;

  const cars = [
    {
      id: 1,
      model: "Tesla Model S Plaid",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "All-electric luxury sedan with 1,020hp and 396-mile range. 0-60 in 1.99 seconds.",
      price: "$89,990",
      category: "electric",
      features: ["1,020 HP", "396mi Range", "Autopilot"],
      rating: 4.8,
      year: 2024,
      mileage: "120 MPGe",
      transmission: "AWD",
      acceleration: "1.99s"
    },
    {
      id: 2,
      model: "BMW M8 Competition",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "High-performance luxury coupe with 617hp twin-turbo V8 engine.",
      price: "$130,000",
      category: "sports",
      features: ["617 HP", "Luxury", "Performance"],
      rating: 4.7,
      year: 2024,
      mileage: "17 MPG",
      transmission: "8-Speed Auto",
      acceleration: "2.9s"
    },
    {
      id: 3,
      model: "Porsche 911 Turbo S",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Iconic sports car with 640hp and all-wheel drive.",
      price: "$216,000",
      category: "sports",
      features: ["640 HP", "AWD", "Premium"],
      rating: 4.9,
      year: 2024,
      mileage: "19 MPG",
      transmission: "8-Speed PDK",
      acceleration: "2.6s"
    },
    {
      id: 4,
      model: "Audi e-tron GT",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Electric grand tourer with 522hp and 238-mile range.",
      price: "$104,900",
      category: "electric",
      features: ["522 HP", "238mi", "Quattro"],
      rating: 4.6,
      year: 2024,
      mileage: "82 MPGe",
      transmission: "AWD",
      acceleration: "3.9s"
    },
    {
      id: 5,
      model: "Mercedes-Benz GLE",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Luxury SUV with advanced safety features and premium interior.",
      price: "$61,000",
      category: "suv",
      features: ["7-Seater", "Luxury", "Safety"],
      rating: 4.5,
      year: 2024,
      mileage: "23 MPG",
      transmission: "9-Speed Auto",
      acceleration: "5.5s"
    },
    {
      id: 6,
      model: "Ford Mustang Mach-E",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "All-electric SUV with 480hp and 305-mile range.",
      price: "$42,995",
      category: "electric",
      features: ["480 HP", "305mi", "Tech"],
      rating: 4.4,
      year: 2024,
      mileage: "100 MPGe",
      transmission: "AWD",
      acceleration: "3.8s"
    },
    {
      id: 7,
      model: "Toyota RAV4 Hybrid",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Fuel-efficient hybrid SUV with all-wheel drive.",
      price: "$31,525",
      category: "suv",
      features: ["Hybrid", "AWD", "Reliable"],
      rating: 4.3,
      year: 2024,
      mileage: "40 MPG",
      transmission: "eCVT",
      acceleration: "7.8s"
    },
    {
      id: 8,
      model: "Honda Civic Type R",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "High-performance front-wheel drive sports sedan.",
      price: "$43,795",
      category: "sports",
      features: ["315 HP", "Track", "Manual"],
      rating: 4.7,
      year: 2024,
      mileage: "22 MPG",
      transmission: "6-Speed Manual",
      acceleration: "4.9s"
    },
    {
      id: 9,
      model: "Lexus RX 350",
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Luxury SUV with premium comfort and reliability.",
      price: "$49,950",
      category: "luxury",
      features: ["Comfort", "Reliable", "Premium"],
      rating: 4.6,
      year: 2024,
      mileage: "25 MPG",
      transmission: "8-Speed Auto",
      acceleration: "7.2s"
    },
    {
      id: 10,
      model: "Chevrolet Corvette Stingray",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "American sports car with 495hp mid-engine design.",
      price: "$65,895",
      category: "sports",
      features: ["495 HP", "Mid-Engine", "Performance"],
      rating: 4.8,
      year: 2024,
      mileage: "19 MPG",
      transmission: "8-Speed DCT",
      acceleration: "2.9s"
    },
    {
      id: 11,
      model: "BMW X7",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      price: "$78,850",
      category: "luxury",
      features: ["7-Seater", "Luxury", "Spacious"],
      rating: 4.5,
      year: 2024,
      mileage: "22 MPG",
      transmission: "8-Speed Auto",
      acceleration: "5.8s"
    },
    {
      id: 12,
      model: "Audi RS 6 Avant",
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "High-performance wagon with 591hp and practical space.",
      price: "$126,000",
      category: "sports",
      features: ["591 HP", "Wagon", "Practical"],
      rating: 4.9,
      year: 2024,
      mileage: "18 MPG",
      transmission: "8-Speed Auto",
      acceleration: "3.5s"
    }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '🚗' },
    { id: 'electric', name: 'Electric', icon: '⚡' },
    { id: 'sports', name: 'Sports', icon: '🏎️' },
    { id: 'luxury', name: 'Luxury', icon: '💎' },
    { id: 'suv', name: 'SUV', icon: '🚙' },
    { id: 'sedan', name: 'Sedan', icon: '🚘' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const carPrice = parseInt(car.price.replace(/[$,]/g, ''));
    const matchesPrice = carPrice >= priceRange[0] && carPrice <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-pink-900 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-pink-500/30 to-rose-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/30 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-rose-600/20 to-pink-500/25 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Circuit Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_79px,rgba(255,42,109,0.03)_80px,transparent_81px),linear-gradient(transparent_79px,rgba(255,42,109,0.03)_80px,transparent_81px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Compact Header */}
      <nav className="bg-black/70 backdrop-blur-2xl shadow-2xl py-4 px-4 sm:px-6 sticky top-0 z-40 border-b border-pink-500/30 relative">
        <div className="max-w-8xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
  <div className="w-full sm:w-auto order-2 sm:order-1"></div>
  <h1 className="text-2xl sm:text-3xl font-black text-white text-center bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x order-1 sm:order-2 tracking-tight">
    PREMIUM AUTO COLLECTION
  </h1>
  <div className="text-base sm:text-lg text-pink-200 font-semibold bg-black/60 backdrop-blur-2xl px-4 py-2 rounded-xl w-full sm:w-auto text-center border border-pink-500/30 shadow-xl shadow-pink-500/20 order-3">
    {filteredCars.length} Vehicles
  </div>
</div>
      </nav>

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 py-6">
        {/* Enhanced Search and Filter Section */}
        <div className="bg-black/50 backdrop-blur-2xl rounded-2xl shadow-xl p-5 sm:p-6 mb-8 border border-pink-500/25 hover:border-pink-400/40 transition-all duration-500">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-between">
            <div className="w-full lg:w-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-pink-500 text-lg">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search by model..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full lg:w-80 pl-12 pr-4 py-3 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/40 bg-black/40 backdrop-blur-2xl text-white placeholder-pink-300/60 transition-all duration-300 hover:border-pink-400/50 shadow-xl text-sm"
              />
            </div>
            
            {/* Price Range Filter */}
            <div className="w-full lg:w-64">
              <label className="block text-pink-300 text-sm font-medium mb-2">
                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => {
                    setPriceRange([parseInt(e.target.value), priceRange[1]]);
                    setCurrentPage(1);
                  }}
                  className="w-full h-2 bg-pink-500/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => {
                    setPriceRange([priceRange[0], parseInt(e.target.value)]);
                    setCurrentPage(1);
                  }}
                  className="w-full h-2 bg-pink-500/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-medium transition-all duration-300 text-xs sm:text-sm backdrop-blur-2xl border ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/40 transform scale-105 border-pink-500/50'
                      : 'bg-black/40 text-pink-200 hover:bg-black/60 border-pink-500/30 hover:border-pink-400/50 hover:scale-105 shadow-lg'
                  }`}
                >
                  <span className="text-base">{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Car Grid - 3 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentCars.map(car => (
            <div 
              key={car.id} 
              className="group relative bg-black/50 backdrop-blur-2xl rounded-2xl shadow-xl overflow-hidden hover:shadow-pink-500/25 transition-all duration-500 border border-pink-500/25 hover:border-pink-400/50 hover:scale-105"
            >
              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Compact Badges */}
                <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg backdrop-blur-2xl border border-pink-400/30">
                  {car.category.toUpperCase()}
                </div>
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-2xl text-white px-2 py-1 rounded-lg text-xs font-semibold border border-pink-500/30 shadow-lg">
                  {car.year}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-2xl text-white px-2 py-1 rounded-lg border border-yellow-500/30 shadow-lg">
                  <span className="text-yellow-400 text-sm">⭐</span>
                  <span className="text-xs font-bold">{car.rating}</span>
                </div>
              </div>
              
              <div className="relative p-4 sm:p-5 bg-gradient-to-b from-black/60 to-black/70">
                <h3 className="text-lg sm:text-xl font-black text-white mb-2 group-hover:text-pink-300 transition-colors duration-300 tracking-tight line-clamp-1">
                  {car.model}
                </h3>
                <p className="text-gray-300 mb-3 leading-relaxed text-xs sm:text-sm font-light line-clamp-2">
                  {car.description}
                </p>
                
                {/* Compact Performance Specs */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="text-center bg-black/40 backdrop-blur-2xl rounded-lg p-2 border border-pink-500/20 hover:border-pink-400/40 transition-colors duration-300 shadow-lg">
                    <div className="text-[10px] text-pink-300 font-medium mb-1">0-60 MPH</div>
                    <div className="text-xs font-bold text-pink-400">{car.acceleration}</div>
                  </div>
                  <div className="text-center bg-black/40 backdrop-blur-2xl rounded-lg p-2 border border-pink-500/20 hover:border-pink-400/40 transition-colors duration-300 shadow-lg">
                    <div className="text-[10px] text-pink-300 font-medium mb-1">EFFICIENCY</div>
                    <div className="text-xs font-bold text-pink-400">{car.mileage}</div>
                  </div>
                </div>
                
                {/* Compact Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {car.features.slice(0, 3).map((feature, index) => (
                    <span 
                      key={index} 
                      className="bg-pink-900/40 backdrop-blur-2xl text-pink-300 px-2 py-1 rounded-lg text-xs border border-pink-500/30 hover:bg-pink-800/50 transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Compact Price and CTA */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-pink-500/20">
                  <div className="flex flex-col">
                    <div className="text-xl sm:text-2xl font-black bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                      {car.price}
                    </div>
                    <div className="text-[10px] text-pink-300 font-light">Starting Price</div>
                  </div>
                  <PrimaryButton 
                    label="Buy Now" 
                    onClick={() => onOrder(car)}
                    type="primary"
                    size="small"
                    className="w-full sm:w-auto bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 shadow-lg shadow-pink-500/40 transform hover:scale-105 border border-pink-400/50 font-bold text-xs px-3 py-2"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact No Results Message */}
        {currentCars.length === 0 && (
          <div className="text-center py-16 bg-black/50 backdrop-blur-2xl rounded-2xl shadow-xl border border-pink-500/25 hover:border-pink-400/40 transition-all duration-500">
            <div className="text-6xl mb-6 animate-bounce">🚗</div>
            <h3 className="text-2xl font-black text-white mb-3 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              No vehicles found
            </h3>
            <p className="text-gray-400 mb-6 text-base font-light max-w-md mx-auto">
              Try adjusting your search criteria or price range
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange([0, 500000]);
              }}
              className="text-pink-400 hover:text-rose-300 font-semibold text-base transition-all duration-300 hover:scale-105 bg-black/60 backdrop-blur-2xl px-6 py-3 rounded-xl border border-pink-500/30 hover:border-pink-400/50 shadow-xl"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Compact Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-3 backdrop-blur-2xl bg-black/50 rounded-2xl p-5 border border-pink-500/25 shadow-xl">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2.5 border border-pink-500/30 rounded-xl disabled:opacity-50 hover:bg-black/60 transition-all duration-300 font-medium text-pink-300 hover:text-white hover:border-pink-400/50 hover:scale-105 backdrop-blur-2xl shadow-lg text-sm"
            >
              <span>←</span>
              Prev
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 backdrop-blur-2xl shadow-lg text-sm ${
                  currentPage === index + 1
                    ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-pink-500/40 transform scale-105 border border-pink-500/50'
                    : 'border border-pink-500/30 hover:bg-black/60 text-pink-300 hover:text-white hover:border-pink-400/50 hover:scale-105'
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2.5 border border-pink-500/30 rounded-xl disabled:opacity-50 hover:bg-black/60 transition-all duration-300 font-medium text-pink-300 hover:text-white hover:border-pink-400/50 hover:scale-105 backdrop-blur-2xl shadow-lg text-sm"
            >
              Next
              <span>→</span>
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-180deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ff2a6d;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 10px rgba(255, 42, 109, 0.5);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ff2a6d;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 10px rgba(255, 42, 109, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Listing;