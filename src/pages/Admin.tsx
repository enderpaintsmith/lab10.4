import { posts } from '../lib/posts';

export default function Admin() {
    return (
        <section className="admin-page">
            <h1>Administration</h1>

            <p>Welcome to the DIY Spaces Admin Dashboard</p>

            {/* The length property returns the total number 
            of elements contained in the posts array. */}

            <h2>Published Articles: {posts.length}</h2>
                
                <ul>

                {/* Iterate over the existing posts array
                to display a list of published articles */}
                {posts.map((post) => (
                    <li key={post.id}>
                        {post.title}
                    </li>
                ))}
            </ul>
        </section>
    );
}