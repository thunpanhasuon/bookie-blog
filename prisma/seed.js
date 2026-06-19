require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.post.createMany({
    data: [
      {
        title: "JavaScript is more than a web Technology",
        slug: "what-is-javascript",
        content: "JavaScript is a high-level programming language primarily used to make web pages interactive and dynamic. HTML provides structure, CSS controls appearance, and JavaScript adds behavior and functionality. Why Was JavaScript Created? In the early days of the internet, websites were mostly static documents. JavaScript was created in 1995 to allow code to run directly inside a user's browser, making websites more interactive and responsive. What Problem Does JavaScript Solve? JavaScript enables interactivity, dynamic content updates, client-side processing, and rich user experiences. It allows websites to react instantly to user actions without constantly reloading pages. A Brief History of JavaScript JavaScript was created by Brendan Eich at Netscape in 1995. It was later standardized as ECMAScript. The AJAX era in the 2000s enabled more interactive web applications. In 2009, Node.js allowed JavaScript to run outside the browser, and ES6 in 2015 introduced major language improvements. Fun Fact: The creator, Brendan Eich, originally named the language Mocha in 1995, but Netscape executives renamed it LiveScript before switching to JavaScript as a deliberate marketing strategy. Why is JavaScript Useful? JavaScript runs in every major browser, has a huge ecosystem of frameworks and libraries, supports full-stack development, and benefits from one of the largest programming communities in the world. JavaScript Outside the Browser With Node.js, JavaScript can be used for server development. Frameworks like React Native support mobile app development, Electron enables desktop applications, and JavaScript can also be used for game development. Conclusion JavaScript evolved from a simple browser scripting language into one of the most important technologies in modern software development. It powers websites, servers, mobile apps, desktop software, and games.",
        description: "An intro to JS"
      },
      {
        title: "Introduction to SQL",
        slug: "intro-to-sql",
        content: "SQL helps you work with databases...",
        description: "An intro to SQL"
      }
    ]
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());