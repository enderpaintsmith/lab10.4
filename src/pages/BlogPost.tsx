import { useParams, Link } from 'react-router-dom';
import { posts } from '../lib/posts';

export default function BlogPost() {

    // Extract the dynamic parameter from the current URL
    const { id } = useParams();

    // Find the post whose slug matches the URL parameter
    const post = posts.find((post) => post.slug === id);

    // Handle URLs that do not match an existing port
    if (!post) {
        return (
            <section>
                <h1>Post not found</h1>
                <Link to="/blog">Return to the Blog</Link>
            </section>
        );
    }

    //Render the matching blog post
    return (
        <article className="blog-post">
            <Link to="/blog">Back to Venues List</Link>

            <h1>{post.title}</h1>
            <p>{post.content}</p>
        </article>
    );
}