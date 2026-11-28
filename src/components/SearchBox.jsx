import { useState } from 'react'

const SearchBox = () => {
  const [text, setText] = useState('')

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-gray-300 p-5 bg-blue-100 shadow-md">
      <input
        type="text"
        placeholder="Search..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border border-gray-300 bg-white rounded-lg p-2 w-72"
      />

      <p className="mt-2 text-gray-700">You typed: {text}</p>
    </div>
  )
}

export default SearchBox