import { createContext, useContext, useReducer } from 'react';

const initialState = {
  selectedAsteroids: [],
};

const asteroidReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_SELECT':
      const exists = state.selectedAsteroids.find(a => a.id === action.asteroid.id);
      if (exists) {
        return {
          ...state,
          selectedAsteroids: state.selectedAsteroids.filter(a => a.id !== action.asteroid.id)
        };
      } else {
        return {
          ...state,
          selectedAsteroids: [...state.selectedAsteroids, action.asteroid]
        };
      }
    default:
      return state;
  }
};

const AsteroidContext = createContext();

export const AsteroidProvider = ({ children }) => {
  const [state, dispatch] = useReducer(asteroidReducer, initialState);
  return (
    <AsteroidContext.Provider value={{ state, dispatch }}>
      {children}
    </AsteroidContext.Provider>
  );
};

export const useAsteroids = () => {
  const context = useContext(AsteroidContext);
  if (!context) {
    throw new Error('useAsteroids must be used within AsteroidProvider');
  }
  return context;
};