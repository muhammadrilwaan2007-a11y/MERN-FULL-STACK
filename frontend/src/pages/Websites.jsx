const Websites = () => {
  const websites = [
    { id: 1, title: "MDN Web Docs", language: "JavaScript"  },
    { id: 2, title: "Tailwind CSS", language: "CSS" },
    { id: 3, title: "React Docs", language: "React" },
  ]

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">Websites</h1>

      <div className="space-y-4">
        {websites.map((site) => (
          <div
            key={site.id}
            className="bg-white p-4 rounded-xl shadow border border-gray-200 flex items-center justify-between"
          >
            <div>
              <h2 className="font-bold text-lg">{site.title}</h2>
              <p className="text-sm text-gray-500">{site.language}</p>
            </div>
           
          </div>
        ))}
      </div>
    </div>
  )
}

export default Websites