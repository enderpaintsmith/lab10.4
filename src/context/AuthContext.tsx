import { createContext, useState, useContext } from 'react';
impor type { ReactNode } from 'react';

// createContext — creates a shared authentication context.
// useState — tracks whether the user is logged in.
// useContext — allows components to access authentication information.
// ReactNode — TS type representing content React can 
// render, including child components.

// Define the shape of our Authentication Context
interface AuthContextType {
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
}

// Define the props accepted by Authentication Provider
// Undeclared values will be created
interface AuthProviderProps {
    children: ReactNode;
}

// Create the authentication context with an initial undefined value
const AuthContext = createContext<AuthContextType |undefined>(undefined);

// Create the authentication provider component
// Specify props w. { children } object destructuring
export function AuthProvider({ children }: AuthProviderProps) {

    // Setter function for user authentication
    // Destructure array in order to update user auth. state
    // Simulate client-side authentication
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

    // Update authentication state when user logs in
    const login = () => {
        setIsAuthenticated(true);
    };

    // Update authetication state when the user logs out
    const logout = () => {
        setIsAuthenticated(false);
    };

    // Provide authentication state nd functions to child components
    // Make use of object property shorthand
    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}