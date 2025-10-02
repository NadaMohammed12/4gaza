// src/contexts/DonationContext.jsx
import { createContext, useState, useContext } from "react";

const DonationContext = createContext();

export function DonationProvider({ children }) {
  const [current, setCurrent] = useState(2425); // المبلغ الحالي

  return (
    <DonationContext.Provider value={{current, setCurrent }}>
      {children}
    </DonationContext.Provider>
  );
}

export function useDonation() {
  return useContext(DonationContext);
}
