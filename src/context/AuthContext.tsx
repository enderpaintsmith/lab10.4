import { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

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
interface AuthProviderProps {
    children: ReactNode;
}

// Create the authentication context with an initial undefined value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create the authentication provider component
// Specify props w. { children } object destructuring
export function AuthProvider({ children }: AuthProviderProps) {

    // Destructure array returned by useState
    // isAuthenticated holds the current authentication state
    // setIsAuthenticated is the setter function used to update state
    // This simulates client-side authentication
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

    // Update authentication state when user logs in
    const login = () => {
        setIsAuthenticated(true);
    };

    // Update authetication state when the user logs out
    const logout = () => {
        setIsAuthenticated(false);
    };

    // Provide authentication state and functions to child components
    // Make use of object property shorthand
    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Create custom hook for accessing the authentication context
export function useAuth() {
    const context = useContext(AuthContext);
    
    // Implement a guard clause
    // Make sure the hook is used within the authentication provider
    if (context === undefined) {
        // Send developer-facing error to check component tree config.
        throw new Error('useAuth must be used within an AuthProvider');

    }
    // Return validated authentication context to a consuming component
    return context;
}