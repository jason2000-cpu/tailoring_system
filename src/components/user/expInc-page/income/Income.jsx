import { useEffect, useState } from "react";
import IncomeTable from "./IncomeTable"
import TableSearchBar from "../../clients-page/UI/TableSearchBar"
import TableSkeleton from "../UI/TableSkeleton";
import DeleteAddEditBtns from "./UI/DeleteAddEditBtns";
import { useQuery, useMutation } from "@apollo/client";
import { DELETE_BUSINESS_INCOME_MUTATION, GET_BUSINESS_INCOME_QUERY, GET_LAST_30D_INCOME } from "../../../../mutations/incomeMutations";
import AddIncomeForm from "./AddIncomeForm";
import EditIncomeForm from "./EditIncomeForm";
import AlertHandler from "../../../AlertHandler";
import DeleteConfirmDialog from "../UI/DeleteConfirmDialog";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";

function Income() {
  const [rows, setRows] = useState([]);
  const [ editRow, setEditRow ] = useState({});
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [ isEditOpen, setIsEditOpen ] = useState(false)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setSeverity ] = useState('');
  const [ confirmDialogOpen, setconfirmDialogOpen ] = useState(false);

  const { refetch: refreshIncomeStat } = useQuery(GET_LAST_30D_INCOME);
  const { data, loading, error, refetch } = useQuery(GET_BUSINESS_INCOME_QUERY);
  const [ deleteIncome, { loading: deleteLoading }] = useMutation(DELETE_BUSINESS_INCOME_MUTATION);


  useEffect(() => {
    if(data) {
      const { businessIncome } = data.getBusinessIncome;
      setRows(businessIncome)
    }
    if(error) console.log(error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddIncome = () => setIsAddIncomeOpen(true)

  const filteredRows = rows.filter(
    (row) =>
      row.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    // console.log("SELECTED ROWS ON DELETE:::",selectedRows)
    setconfirmDialogOpen(false)
    try {
      const response = await deleteIncome({ variables: { incomeIds: selectedRows }})
      const { status, message } = response.data.deleteIncome;
      if(status === 'Success') {
        setMessage(message)
        setOpenAlert(true);
        setSeverity('success');
        setSelectedRows([]);
        await refreshIncomeStat()
        await refetch();
      }

    } catch (error) {
      console.log(error);
      alert(error.message)
    }
    
  };


  const handleEdit = () => {
    const rowToEdit = rows.find((row) => row.id === selectedRows[0]);
    console.log(rowToEdit)
    setEditRow(rowToEdit);
    setIsEditOpen(true);
  };


    return (
        <div>
            <div className="space-y-4 md:space-y-0 mb-4 md:flex  justify-between ">
                <TableSearchBar 
                    filteredRows={filteredRows} 
                    searchTerm={searchTerm} 
                    handleSearch={handleSearch}
                    type={"income"}

                    />
                <DeleteAddEditBtns 
                    selectedRows={selectedRows} 
                    setconfirmDialogOpen={setconfirmDialogOpen} 
                    handleEdit={handleEdit}
                    type={"income"}
                    handleAddIncome={handleAddIncome}

                    />
            </div>
            <div className="w-[22.5rem] md:w-full my-4 md:my-0">
              {
                loading ? 
                  <TableSkeleton /> : 
                  <IncomeTable  
                    filteredRows={filteredRows} 
                    handleSelectionChange={handleSelectionChange}

                  />
                
              }
            </div>

            <AddIncomeForm
              isAddIncomeOpen={isAddIncomeOpen}
              setIsAddIncomeOpen={setIsAddIncomeOpen}
              refetch={refetch}

             />

            <EditIncomeForm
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

            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message} 

              />

            { deleteLoading &&  <ScaleLoadingSpinner loading={deleteLoading} /> }
        </div>
    )
}

export default Income