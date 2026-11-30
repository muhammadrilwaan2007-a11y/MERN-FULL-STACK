import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-48 bg-gray-200 p-5 flex flex-col h-screen'>
      <h2 className='font-bold'>Menu</h2>
      <Link to="/dashboard" className='mt-3'>Dashboard</Link>
      <Link to="/websites" className='mt-3'>Websites</Link>
      <Link to="/git" className='mt-3'>GitHub</Link>
      <Link to="/tutorials" className='mt-3'>Tutorials</Link>
      <Link to="/languages" className='mt-3'>Languages</Link>
      <Link to="/favorites" className='mt-3'>Favorites</Link>
      <Link to="/add" className='mt-3'>Add Resource</Link>
      <Link to="/crash">Crash Test</Link>
      <Link to="/login" className='mt-auto'>Login</Link>
    </div>
  )
}

export default Sidebar