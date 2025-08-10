import logo from "../assets/1.png"

import { Fragment } from 'react/jsx-runtime'

const Header = () => {
  return (
    <Fragment>
      <header className="bg-gray-900 text-white font-bold shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">MyWebsite</h1>
        <img className="h-[50px] w-[50px] border-gray-300 p-2 m-1 rounded-[50%]" src={logo} alt="my logo" />
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded text-black"
          />
          <button className="bg-white text-blue-600 px-4 py-1 rounded hover:bg-gray-200 transition">
            Click
          </button>
        </div>
      </div>
      </header>
    
    </Fragment>
  )
}

export default Header
