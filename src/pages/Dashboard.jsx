import SearchBox from '../components/SearchBox'

const Dashboard = () => {
  const totalSaved = 12
  const totalWebsites = 4

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="flex flex-wrap gap-6 items-start">
        {/* Left Side: Search Bar */}
        <SearchBox />

        {/* Right Side: Square Boxes */}
        <div className="flex flex-wrap gap-4">
          <div className="w-44 h-44 bg-white rounded-xl shadow border border-gray-200 flex flex-col items-center justify-center">
            <h2 className="text-sm font-semibold text-gray-500">Total Saved</h2>
            <p className="text-4xl font-bold text-slate-900 mt-2">{totalSaved}</p>
          </div>

          <div className="w-44 h-44 bg-white rounded-xl shadow border border-gray-200 flex flex-col items-center justify-center">
            <h2 className="text-sm font-semibold text-gray-500">Websites</h2>
            <p className="text-4xl font-bold text-slate-900 mt-2">{totalWebsites}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard