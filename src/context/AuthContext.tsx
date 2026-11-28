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