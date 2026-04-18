import { createContext, useContext, useState } from 'react';
import { getRecommendations } from '../utils/recommendations';

const UserProfileContext = createContext();

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(null);

  function updateProfile(newProfile) {
    setProfile(newProfile);
    // save to localStorage so it persists on refresh
    localStorage.setItem('fintech_profile', JSON.stringify(newProfile));
  }

  function loadSavedProfile() {
    try {
      const saved = localStorage.getItem('fintech_profile');
      if (saved) {
        setProfile(JSON.parse(saved));
        return true;
      }
    } catch (e) {
      // if localStorage fails just skip it
    }
    return false;
  }

  function isProfileComplete() {
    if (!profile) return false;
    return (
      profile.riskTolerance &&
      profile.investmentHorizon &&
      profile.monthlyCapacity > 0 &&
      profile.liquidityPreference &&
      profile.investmentGoal
    );
  }

  function getMatchingProducts(products) {
    if (!isProfileComplete()) return [];
    return getRecommendations(products, profile);
  }

  return (
    <UserProfileContext.Provider value={{
      profile,
      updateProfile,
      loadSavedProfile,
      isProfileComplete,
      getMatchingProducts
    }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  return useContext(UserProfileContext);
}
