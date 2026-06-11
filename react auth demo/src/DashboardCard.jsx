import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context container
const AuthContext = createContext(null);

// 2. Create the Provider that holds the state
export const AuthProvider = ({ children }) => {
  // Moving your exact states here so they are global
  const [name, setName] = useState("");
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ name, setName, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Create a clean shortcut hook to use this context
export const useAuth = () => useContext(AuthContext);