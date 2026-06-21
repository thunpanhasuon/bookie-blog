import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })


import Avatar from './components/Avatar'
import Social from './components/Social'

export default async function Home() {

  const recentBlog = await prisma.post.findMany();
  
  return (
    <main className="max-w-2xl mx-auto px-4 py-15"> 
      <Avatar /> 

      <h2 className="mt-16 mb-2 text-2xl">Hello I'm Panha</h2>
      <h1 className="text-5xl mb-4">I write about things I learn as a dev.</h1>
      <p className="text-gray-400 text-lg mb-8">CS student. Intern at  <span className="text-[#102e4a] font-semibold">SKAI Technology</span>. Interested in web, backend espically with Web Technolgoy</p>
      <a href="/blog" className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200">
        Read the blog →
      </a>

      <Social />

      <div className="max-w-2xl mx-auto px-4 py-10">
          <ul className="flex flex-col gap-8 py-5">
            { recentBlog.map((blog) => (
                <li key={blog.id}>
                    <a href={`/blog/${blog.slug}`} target="_blank">
                       <p className="text-sm text-gray-400 mb-1">{blog.createdAt.toDateString()}</p>
                        <h2 className="text-xl font-semibold hover:underline">{blog.title}</h2>
                        <p className="text-gray-400 mt-1">{blog.description}</p> 
                    </a>
                </li>                
            ))}
        </ul>
      </div>
    </main>
  );
}