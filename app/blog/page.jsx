export default function Blog() {
    const blogPost = [
        {
          title: "JavaScript: The Language That Brought the Web to Life",
          description: "How a 10-day hack became the most used language in the world.",
          slug: "javascript",
          date: "June 17, 2025",
        }
    ]
    return (
        <main className="max-w-2xl mx-auto px-4 py-10"> 
            <h1 className="text-4xl mt-6 mb-4">Bookie-Blog</h1>
            <a className="text-gray-400 mb-10">Things I learned, figured out, or found interesting.</a>
            <ul className="flex flex-col gap-8 py-5">
                { blogPost.map((post) => (
                    <li key={post.slug}>
                        <a href={`/blog/${post.slug}`}>
                            <p className="text-sm text-gray-400 mb-1">{post.date}</p>
                            <h2 className="text-xl font-semibold hover:underline">{post.title}</h2>
                            <p className="text-gray-400 mt-1">{post.description}</p>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    )
}