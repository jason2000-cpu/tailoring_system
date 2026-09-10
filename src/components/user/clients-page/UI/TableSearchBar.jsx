import PropTypes from "prop-types"
import { IoSearch } from "react-icons/io5";


function TableSearchBar({ filteredRows, searchTerm, handleSearch, type}) {

    return (
        <div className="md:flex md:items-center md:space-x-6 space-y-3 md:space-y-0">
            <span className="font-heading font-bold text-xl text-custom-black">
                {
                    type === 'customers' ? 'Customers' :
                    type === 'orders' ? 'Orders' :
                    type === 'income' ? 'Income' :
                    type === 'users' ? 'Users' : 'Expenses'
                }
                <span className="text-custom-gray font-normal"> ({filteredRows?.length})</span>
            </span>
            <div className="flex items-center gap-2 bg-white border border-gray-300 px-3 md:w-80 h-10 rounded-lg focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600">
                <IoSearch size={18} className="text-custom-gray shrink-0" />
                <input
                    type="text"
                    placeholder="Search name or email"
                    className="outline-none w-full bg-transparent text-sm"
                    value={searchTerm}
                    onChange={handleSearch}
                    />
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
