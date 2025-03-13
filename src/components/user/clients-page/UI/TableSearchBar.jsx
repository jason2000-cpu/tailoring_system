import PropTypes from "prop-types"
import { IoSearch } from "react-icons/io5";


function TableSearchBar({ filteredRows, searchTerm, handleSearch, type}) {
    console.log("FILTERED ROWS LENGTH:::", filteredRows)

    return (
        <div className="md:flex md:space-x-10 space-y-4 md:space-y-0">
        <span className="font-bold text-2xl">
            {
                type === 'customers' ? 'Customers' : 
                type === 'orders' ? 'Orders' : 
                type === 'income' ? 'Income' : 
                type === 'users' ? 'Users' : 'Expenses'
            }
            ({filteredRows?.length})
        </span>
        <div className="flex items-center justify-between border border-light-green p-1 md:w-96 h-10 rounded">
            <input 
                type="text" 
                placeholder={
                    type === 'customers' ? 'Search Customer' : 
                    type === 'orders' ? 'Search Orders' : 
                    type == 'income' ? 'Search Income' : 
                    type === 'users' ? 'Search Users' : 'Search Expenses'
                    }
                className="outline-none w-full px-1"
                value={searchTerm}
                onChange={handleSearch}
                 />
                 <IoSearch size={24} className="text-light-green" />
        </div>
    </div>
    )
}

TableSearchBar.propTypes = {
    filteredRows: PropTypes.array.isRequired,
    searchTerm: PropTypes.string.isRequired,
    handleSearch: PropTypes.func.isRequired,
    type: PropTypes.string.isRequired
}

export default TableSearchBar