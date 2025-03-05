import PropTypes from "prop-types";

function IncExpBtns({ active, setActive }){

    return (
        <div className="flex justify-end  mb-6 space-x-6">
            <button
                className={`${active === 'income' ? 'bg-light-green text-custom-white': 'border-light-green text-light-green' } border rounded px-3`}
                onClick={() => setActive('income')}
            >
            Income
            </button>
            <button
                className={`${active === 'expenses' ? 'bg-light-green text-custom-white': 'border-light-green text-light-green' } border rounded px-3`}
                onClick={() => setActive('expenses')}
            >
            Expenses
            </button>
        </div>
    )
}

IncExpBtns.propTypes = {
    active: PropTypes.string.isRequired,
    setActive: PropTypes.func.isRequired
}

export default IncExpBtns;