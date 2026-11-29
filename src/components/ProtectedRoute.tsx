import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';

// Define the props accepted by the ProtectedRoute component
// ReactNode allows the children prop to contain renderable
// React content, including other components.
interface ProtectedRouteProps {
    children: ReactNode;
}

// Destructure children from the component's props
// This represents the component we want to protetct
export default function ProtectedRoute({
    children
}: ProtectedRouteProps) {

    // Access the current authentication state
    const { isAuthenticated } = useAuth();

    //Implement a guard clause to prevent unauthenticated
    // Users from accessing the protected content
    if(!isAuthenticated) {

        //Navigate performs a declarative redirect
        //The replace prop replaces the current entry in
        // the browser's history instead of adding a new one
        return <Navigate to="/login" replace />;

    }

    // If the user is authenticated, render the child component
    // Pass into ProtectedRoute
    return <>{children}</>;
}