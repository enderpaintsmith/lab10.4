import { Link } from 'react-router-dom';

// Export the Home component for use in App.tsx
// This component is rendered when the URL matches "/"
export default function Home() {
    return (
        <section className="home-page">
            <p className="eyebrow">Punk Rock. History. Free Expression. </p>
            <h1>DIY Spaces</h1>
            <h2>A History of DIY/Punk Venues in America</h2>

            <p>
                Exploring the independent venues, underground communities,
                and collective spaces that helped shape American punk culture 
                from the underground up.
            </p>

            {/* Link enables client-side navigation without
                triggering a full page reload.

                The to prop specifies the destination route.
                React Router matches /blog to the corresponding
                Route defined in App.tsx. */}

            <Link to="/blog" className="primary-button">
                Explore the Venues
            </Link>
        </section>
    )
}