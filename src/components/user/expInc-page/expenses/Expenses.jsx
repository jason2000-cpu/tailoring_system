import { useEffect, useMemo, useState } from "react";
import TableSearchBar from "../../clients-page/UI/TableSearchBar"
import TableSkeleton from "../UI/TableSkeleton";
import DeleteAddEditBtns from "./UI/DeleteAddEditBtns";
import { useQuery, useMutation } from "@apollo/client";
import { DELETE_BUSINESS_EXPENSE_MUTATION, GET_BUSINESS_EXPENSES_QUERY, GET_LAST_30D_EXPENSES } from "../../../../mutations/expenses";
import ExpensesTable from "./ExpensesTable";
import AddExpensesForm from "./AddExpensesForm";
import EditExpenseForm from "./EditExpenseForm";
import DeleteConfirmDialog from "../UI/DeleteConfirmDialog";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";
import { useAlert } from "../../../../hooks/useAlert";

function Expenses() {
  const [rows, setRows] = useState([]);
  const [ searchTerm, setSearchTerm ] = useState('');
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [ isEditOpen, setIsEditOpen ] = useState(false)
  const [ editRow, setEditRow ] = useState({});
  const [selectedRows, setSelectedRows] = useState([]);
  const [ confirmDialogOpen, setconfirmDialogOpen ] = useState(false);

  const { refetch: refreshExpensesStat } = useQuery(GET_LAST_30D_EXPENSES);
  const { data, loading, error, refetch } = useQuery(GET_BUSINESS_EXPENSES_QUERY);
  const [ deleteExpense, { loading: deleteLoading } ] = useMutation(DELETE_BUSINESS_EXPENSE_MUTATION);

  const { notify } = useAlert();

  useEffect(() => {
    if(data) {
      const { data:businessExpenses } = data.getBusinessExpenses;
      setRows(businessExpenses)
    }
    if(error) console.log(error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return rows.filter((row) => 
        row.category.toLowerCase().includes(term) ||
        row.description.toLowerCase().includes(term)        
    )
  }, [ rows, searchTerm ])

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    setconfirmDialogOpen(false);
    try {
      const response = await deleteExpense({ variables: { expenseIds: selectedRows }})
      const { success, message } = response.data.deleteExpense;

      notify(message, success ? 'success' : 'error');

      if(success) {
        setSelectedRows([]);
        await refreshExpensesStat() 
        await refetch();
      }

    } catch (error) {
      console.log(error);
      notify(error.message, 'error')
    }
    
  };

  const handleAddPayment = () => setIsAddExpenseOpen(true);

  const handleEdit = () => {
    const rowToEdit = rows.find((row) => row.id === selectedRows[0]);
    console.log(rowToEdit)
    setEditRow(rowToEdit);
    setIsEditOpen(true);
  };


    return (
        <div>
            <div className="space-y-4 md:spacey-0 md:flex justify-between mb-4">
                <TableSearchBar 
                    filteredRows={filteredRows} 
                    searchTerm={searchTerm} 
                    handleSearch={handleSearch}
                    type={"expenses"}

                    />
                <DeleteAddEditBtns 
                    selectedRows={selectedRows} 
                    setconfirmDialogOpen={setconfirmDialogOpen} 
                    handleEdit={handleEdit}
                    handleAddPayment={handleAddPayment}

                    />
            </div>
            <div className="w-[22.5rem] md:w-full my-4 md:my-0">
              {
                loading ? 
                  <TableSkeleton /> : 
                  <ExpensesTable  
                    filteredRows={filteredRows} 
                    handleSelectionChange={handleSelectionChange}
                    handleAddPayment={handleAddPayment}
                      
                  />
                
              }
            </div>


              <AddExpensesForm
                isAddExpenseOpen={isAddExpenseOpen}
                setIsAddExpenseOpen={setIsAddExpenseOpen}
                refetch={refetch}

              />

              <EditExpenseForm
                setIsEditOpen={setIsEditOpen}
                isEditOpen={isEditOpen}
                editRow={editRow}
                refetch={refetch}
              />
            
            <DeleteConfirmDialog 
              handleDelete={handleDelete}  
              confirmDialogOpen={confirmDialogOpen} 
              setconfirmDialogOpen={setconfirmDialogOpen}
            />

             { deleteLoading &&  <ScaleLoadingSpinner loading={deleteLoading} /> }

        </div>
    )

}

export default Expenses;
