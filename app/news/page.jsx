
export default async function News() {
    const res = await fetch("https://dev.to/api/articles?tag=programming&per_page=10");
    const newArtical = await res.json(); 
    console.log(newArtical);
   return (
    <main className="max-w-2xl mx-auto px-4 py-10"> 
         <img 
                  src="/new.jpg" 
                  alt="JavaScript" 
                  className="w-full h-64 object-cover rounded-xl mb-8" 
          />
        <h1 className="text-4xl mt-6 mb-4">Daily Programmig News</h1>
        <a className="text-gray-400 mb-10">Latest articles from the programming community.</a>
        <ul className="flex flex-col gap-8 py-5">
            { newArtical.map((artical) => (
                <li key={artical.id}>
                    <a href={artical.url} target="_blank">
                        <p className="text-sm text-gray-400 mb-1">{new Date(artical.published_at).toDateString()}</p>
                        <h2 className="text-xl font-semibold hover:underline">{artical.title}</h2>
                        <p className="text-gray-400 mt-1">{artical.description}</p>
                    </a>
                </li>                
            
            ))}
        </ul>
    </main>
   ); 
}