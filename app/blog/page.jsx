import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"


const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL})
const prisma = new PrismaClient({adapter})

export default async function Blog() {
    const posts = await prisma.post.findMany({
        orderBy: {createdAt: 'desc'}
    })
    
    return (
        <main className="max-w-4xl mx-auto px-4 py-10"> 
         <img 
                  src="/book.jpg" 
                  alt="JavaScript" 
                  className="w-full h-64 object-cover rounded-xl mb-8" 
          />
            <h1 className="text-4xl mt-6 mb-4">Bookie-Blog-Post</h1>
            <a className="text-gray-400 mb-10">Things I learned, figured out, or found interesting.</a>
            <ul className="flex flex-col gap-8 py-5">
                { posts.map((post) => (
                    <li key={post.slug}>
                        <a href={`/blog/${post.slug}`}>
                            <p className="text-sm text-gray-400 mb-1">{post.createdAt.toDateString()}</p>
                            <h2 className="text-xl font-semibold hover:underline">{post.title}</h2>
                            <p className="text-gray-400 mt-1">{post.description}</p>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    )
}