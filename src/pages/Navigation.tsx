import { useEffect, useState } from 'react';
import { HiAdjustmentsHorizontal } from 'react-icons/hi2';
import { IoCloseSharp } from 'react-icons/io5';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const [isActive, setIsActive] = useState("");
  const location = useLocation();

  useEffect(() => {
    setIsActive(location.pathname || '/');
  }, [location.pathname]);

  const handleLinkClick = (path: string) => {
    setIsActive(path);
    setIsOpen(false); 
  };


  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/favourites", label: "Favourites" },
    { to: "/login", label: "Login" },
    { to: "/registration", label: "Registration" },
  ];

  return (
    <nav className="bg-gray-900 text-white font-bold sticky top-0 z-10">
      <div className="flex justify-between items-center px-6 py-3 md:py-4 container mx-auto">
        <div className="text-xl">MyApp</div>

      
        <button onClick={toggleMenu} className="md:hidden text-2xl">
          {isOpen ? <IoCloseSharp /> : <HiAdjustmentsHorizontal />}
        </button>

        {/* Desktop */}
        <ul className="hidden md:flex gap-6">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => handleLinkClick(to)}
                className={`${
                  isActive === to
                    ? "bg-blue-700 text-white"
                    : "hover:underline hover:bg-blue-600"
                } px-4 py-2 rounded-2xl transition duration-300`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* mob nav */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-3 px-6 pb-4">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => handleLinkClick(to)}
                className={`block ${
                  isActive === to
                    ? "bg-blue-700 text-white"
                    : "hover:underline hover:bg-blue-600"
                } px-4 py-2 rounded-2xl transition duration-300`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navigation;



// import { useEffect, useState } from 'react';
// import { HiAdjustmentsHorizontal } from 'react-icons/hi2'
// import { IoCloseSharp } from 'react-icons/io5';
// import { Link, useLocation } from 'react-router-dom'

// const Navigation = () => {


// const links = [
//   { to: "/", label: "Home" },
//   { to: "/about", label: "About" },
//   { to: "/favourites", label: "Favourites" },
//   { to: "/login", label: "Login" },
//   { to: "/registration", label: "Registration" },
// ];





// const [isOpen, setIsOpen] = useState(false);
// const toggleMenu = () => {
//   setIsOpen(!isOpen);
// }


// const [isActive, setIsActive] = useState("");
// const location = useLocation();
// useEffect (() => {
//   setIsActive(location.pathname || '/');
// }, [location.pathname]);
// const handleLinkClick = (path: string) => {
//   setIsActive(path);
// }





//   return (   
    
//     <nav className="bg-blue-500 text-white text-bold">
//       <div className="flex justify-between items-center px-6 py-3">
//         <h1 className="text-xl font-bold">My App</h1>
//         <button onClick={toggleMenu} className='md:hidden'>
//           {isOpen ? <IoCloseSharp /> : <HiAdjustmentsHorizontal />}
//         </button>
//       </div>
//       <ul className={`md:flex justify-center gap-[20px] px-6 py-3 ${isOpen ? 'block' : 'hidden'} md:block`}>
//     {links.map(({ to, label }) => (
//   <li key={to}>
//     <Link
//       onClick={() => handleLinkClick(to)}
//       to={to}
//       className={`${
//         isActive === to
//           ? "bg-blue-700 text-white p-[10px] rounded-2xl"
//           : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"
//       }`}
//     >
//       {label}
//     </Link>
//      <button onClick={toggleMenu} className='md:hidden'>
//     //       { isOpen ? <IoCloseSharp /> :  <HiAdjustmentsHorizontal /> }
//     //       </button>
//   </li>
// ))}

//      {/* <div>
//        <nav className="bg-blue-500 text-white text-bold">
//         <ul  className={`md:flex justify-center gap-[20px] px-6 py-3 ${isOpen ? 'block' : 'hidden'} md:block`}>
          
//          <li>
//            <Link onClick={() => handleLinkClick ("/")} 
//              to="/"
//              className={`${ isActive === "/" ? "text-blue-500" : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"}`}
//             >Home</Link>
//          </li>
//          <li>
//              <Link onClick={() => handleLinkClick ("/about")}
//               to="/about"
//                className={`${isActive ===  "/about" ? "text-blue-500" : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"}`}
//               >About</Link>
//            </li>
//            <li>
//              <Link onClick={() => handleLinkClick ("/favourites")}
//               to="/favourites" 
//               className={`${ isActive ===  "/favourites" ? "text-blue-00" : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"}`}
//               >Favourites</Link>
//            </li>
//            <li>
//              <Link onClick={() => handleLinkClick ("/login")} 
//              to="/login" 
//             className={`${ isActive === "/login" ? "text-blue-500" : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"}`}
//              >Login</Link>
//           </li>
//            <li>
//              <Link onClick={() => handleLinkClick ("/registration")}
//               to="/registration" 
//              className={`${isActive === "/registration" ? "text-blue-500" : "hover:underline hover:bg-blue-600 p-[10px] rounded-2xl"}`}
//               >Registration</Link>
//            </li>   
//          </ul>

//          <button onClick={toggleMenu} className='md:hidden'>
//            { isOpen ? <IoCloseSharp /> :  <HiAdjustmentsHorizontal /> }
//            </button>
//        </nav>
//       </div>
//   )
// } */}
// )}
// export default Navigation 