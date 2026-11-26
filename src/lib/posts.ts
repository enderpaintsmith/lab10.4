// Define the structure of Blog posts
// with TS interface
export interface Post {
    id: number;
    slug: string;
    title: string;
    content: string;
}

// const posts: Post[] = [
//     { /* first post */ },
//     { /* second post */ },
//     { /* third post */ }
// ];

//Create an array of blog post objects

// Create an array of blog posts about iconic DIY punk venues
export const posts: Post[] = [
    {
        id: 1,
        slug: "924-gilman-street",
        title: "924 Gilman Street: Berkeley, CA",
        content: "Established in 1986, 924 Gilman Street became a cornerstone of the East Bay punk scene. The volunteer-run, all-ages venue helped foster bands such as Operation Ivy, Green Day, and Rancid while maintaining its commitment to DIY punk culture."
    },
    {
        id: 2,
        slug: "abc-no-rio",
        title: "ABC No Rio: New York, NY",
        content: "Located on Manhattan's Lower East Side, ABC No Rio became an important space for underground art, activism, and DIY hardcore punk. Bands such as Born Against, Rorschach, and Citizens Arrest were associated with its influential hardcore scene."
    },
    {
        id: 3,
        slug: "che-cafe",
        title: "The Che Café: San Diego, CA",
        content: "The Che Café became an important part of Southern California's underground punk and hardcore community. Its DIY ethos and all-ages shows helped support a music scene associated with bands such as Drive Like Jehu, Swing Kids, and The Locust."
    }
];// Create an array of blog posts
export const posts: Post[] = [
    {
        id: 1,
        slug: "924-gilman-street",
        title: "924 Gilman Street: Berkeley, CA",
        content: "Established in 1986, 924 Gilman Street became a cornerstone of the East Bay punk scene. The volunteer-run, all-ages venue helped foster bands such as Operation Ivy, Green Day, and Rancid while maintaining its commitment to DIY punk culture."
    },
    {
        id: 2,
        slug: "abc-no-rio",
        title: "ABC No Rio: New York, NY",
        content: "Located on Manhattan's Lower East Side, ABC No Rio became an important space for underground art, activism, and DIY hardcore punk. Bands such as Born Against, Rorschach, and Citizens Arrest were associated with its influential hardcore scene."
    },
    {
        id: 3,
        slug: "che-cafe",
        title: "The Che Café: San Diego, CA",
        content: "The Che Café became an important part of Southern California's underground punk and hardcore community. Its DIY ethos and all-ages shows helped support a music scene associated with bands such as Drive Like Jehu, Swing Kids, and The Locust."
    }
];