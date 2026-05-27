import { createContext, useContext, useState } from 'react';

const RoomContext = createContext();

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: 0,
    maxPrice: 10000,
    capacity: 0,
  });

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  };

  const resetFilters = () => {
    setFilters({
      type: '',
      minPrice: 0,
      maxPrice: 10000,
      capacity: 0,
    });
  };

  const value = {
    rooms,
    setRooms,
    filteredRooms,
    setFilteredRooms,
    isLoading,
    setIsLoading,
    error,
    setError,
    filters,
    updateFilters,
    resetFilters,
  };

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
};

export const useRoom = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRoom must be used within RoomProvider');
  }
  return context;
};
