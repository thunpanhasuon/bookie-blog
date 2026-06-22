
      
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"


const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL})
const prisma = new PrismaClient({adapter})

export default function Project() {
     const project = [
        {
    slug: "student-management-system",
    title: "Student Management System",
    description:
      "A C++ console application for managing students, calculating grades, sorting results, and generating reports from CSV files.",
    createdAt: new Date("2026-06-15"),
  },
  {
    slug: "personal-blog",
    title: "Personal Blog",
    description:
      "A blog built with Next.js where I write about programming, backend development, and things I learn along the way.",
    createdAt: new Date("2026-06-17"),
  },
  {
    slug: "contact-form-api",
    title: "Contact Form API",
    description:
      "A backend service that handles contact form submissions, validation, and email delivery.",
    createdAt: new Date("2026-06-18"),
  },
  {
    slug: "compiler",
    title: "How Build A Compiler Using Rust 🦀 😳",
    description:
      "This how you build a simple basic compiler that teach you the fundermential of computer",
    createdAt: new Date("2026-06-18"),
  },
     ]
     return (
         <main className="max-w-2xl mx-auto px-4 py-10"> 
         <img 
                  src="/project.webp" 
                  alt="JavaScript" 
                  className="w-full h-64 object-cover rounded-xl mb-8" 
          />
            <h1 className="text-4xl mt-6 mb-4">Welcome To My Project Hub</h1>
            <a className="text-gray-400 mb-10">Things I learned, figured out, or found interesting.</a>
               <ul className="flex flex-col gap-8 py-5">
                { project.map((post) => (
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
    ); 
}