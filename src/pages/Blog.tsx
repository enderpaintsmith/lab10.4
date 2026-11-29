import { Link } from 'react-router-dom';
import { posts } from '../lib/posts';

// Link enables client-side navigation without a full page reload.
// posts is a named export containing our array of blog post objects.

// Export the Blog component so it can be imported into App.tsx
// and rendered when the user navigates to the /blog route
export default function Blog() {
    return (
        <section className="blog-page">
            <h1> The Venues</h1>
            <p>
                A collection of influential spaces representing emerging and impactful American DIY Punk artists throughout the last 50 years-ish
            </p>
            <div className="post-grid">

                {/* Iterate over the post array and render each article */}

                {/* .map() is a higher-order array method that accepts
                    a callback function and returns a new array.
                    The post parameter represents the current object
                    during each iteration.

                    The arrow function implicitly returns a JSX element
                    because its expression is wrapped in parentheses.

                    React renders the resulting array of JSX elements
                    And the original posts array is not modified. */}

                {posts.map((post) => (
                    <article key={post.id} className = "post-card">

                        {/* The key prop gives each rendered article
                            a stable, unique identifier.

                            React uses keys during reconciliation to
                            identify which elements have been added,
                            removed, or reordered between renders.

                            post.id references the numeric id property
                            defined in our Post interface. */}

                        <h2>{post.title}</h2>

                        {/* Display a preview of the article */}

                        {/* .slice() extracts a portion of a string
                            without modifying the original string.

                            0 represents the starting index.
                            120 represents the ending index (exclusive).

                            The resulting substring contains up to
                            the first 120 characters of post.content.

                            The ellipsis is appended as JSX text. */}

                        <p>{post.content.slice(0, 120)}...</p>

                        {/*  Construct a dynamic URL using the post slug */}

                        {/* Template literals use backticks to construct
                            strings containing dynamic expressions.

                            ${post.slug} is string interpolation.
                            JavaScript evaluates the expression and
                            inserts its value into the URL string.

                            The outer curly braces allow a JavaScript
                            expression to be evaluated inside JSX.

                            The to prop specifies the destination URL.

                            Example: /blog/abc-no-rio

                            React Router matches this URL against
                            the /blog/:id route defined in App.tsx.

                            BlogPost.tsx will retrieve the dynamic
                            parameter and locate the matching article. */}

                        <Link to={`/blog/${post.slug}`}>
                        Read More
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}