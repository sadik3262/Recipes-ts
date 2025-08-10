
const SearchBar = ({searchTerm, setSearchTerm}:any) => {
  return (
    <>
     <input type="text"
     value={searchTerm}
     onChange={(e) => setSearchTerm(e.target.value )}
     placeholder="search for recipes"
     className="p-3 border rounded-md w-full mb-6 shadow-sm focus:outline-none"/> 
    </>
  )
}

export default SearchBar
