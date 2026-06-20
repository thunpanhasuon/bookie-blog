export const dynamic = "force-dynamic";

import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

export function getUrlPath(urlID) {
    return `/image/${urlID}` + `.jpg`;
}
export default async function PostPage({params}) {
    const {slug } = await params
    const post = await prisma.post.findUnique({
        where: {slug}
      
    })

    if (!post) return <p>Post not Found :(</p>

    return (
    <main className="max-w-2xl mx-auto px-4 py-10">
     <img 
              src={getUrlPath(post.id)}
              alt="JavaScript" 
              className="w-full h-64 object-cover rounded-xl mb-8" 
      />
    <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
    <p className="text-sm text-gray-400 mb-8">{post.createdAt.toDateString()}</p>
    <div className="flex flex-col gap-4 text-gray-800 leading-relaxed">
      {post.content.split('\n').map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>


    </main>
    )
}