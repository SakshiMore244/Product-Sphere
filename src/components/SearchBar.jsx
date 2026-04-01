import React from "react";
import { Search } from "lucide-react";
import { Cartcontext } from "../context/Cartcontext";
 
 
const SearchBar = () =>{
 
    // const [searchTerm, setSearchTerm] = useContext(Cartcontext)
 
    return(
        <div class="search-container">
            <input type="text" placeholder="Search.." />
            <button type="submit">
                <Search color="#000000" />
            </button>
        </div>
    )
}
 
export default SearchBar