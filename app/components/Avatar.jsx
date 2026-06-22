export default function Avatar() {
    return (
      <div className="relative mb-8">
        <img 
        src="cover.jpg"
        alt="JavaScript" 
        className="w-full h-64 object-cover rounded-xl"
        />
        <img 
        src="profile.jpg" 
        alt="Panha" 
        className="w-24 h-24 rounded-full border-4 border-white object-cover absolute -bottom-12 left-6 shadow-md"
        />
      </div>

    )
}