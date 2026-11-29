import { useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";

export default function login() {

    // Access the login function from our authentication context
    const { login } = useAuth();

    //useNavigate returns a function that allows us to
    //programatically navigate to another route
    const navigate = useNavigate();

    //Define an event handler for the login button
    const handleLogin = () => {

        // U[date the shared authentication state to true
        login();

        // Programmatically navigate to the admin page
        // after updating the authentication state.
        navigate('/admin');
    };

    return (
        <section className="login-page">
            <h1>Login</h1>

            <p>Sign in to access the DIY Spaces Admin Page</p>

            {/*  Pass the function reference to the event handler.
                React executes handleLogin when the button is clicked,
                rather than immediagtely during rendering */}

                <button className="primary-button" onClick={handleLogin}>
                    Login
                </button>
        </section>
    );
}