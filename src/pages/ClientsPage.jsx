import {  useEffect, useState } from "react";
import UserLayout from "../components/user/userLayout";
import ClientsTable from "../components/user/clients-page/ClientsTable";
import EditCustomerForm from "../components/user/clients-page/EditCustomerForm";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import EditDeleteBtns from "../components/user/clients-page/UI/EditDeleteBtns";
import AddCustomerForm from "../components/user/clients-page/AddCustomerForm";
import { useMutation, useQuery } from "@apollo/client";
import { DELETE_CUSTOMER_MUTATION, GET_BUSSINESS_CUSTOMERS_QUERY } from "../mutations/customersResolvers";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import AlertHandler from "../components/AlertHandler";
import ViewCustomerDialog from "../components/user/clients-page/ViewCustomerDialog";


function ClientsPage(){
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setServerity ] = useState('')
  const [editRow, setEditRow] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [ viewRow, setViewRow ] = useState(null);
  const [ isViewOpen, setIsViewOpen ] = useState(false);

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);
  const [ deleteClient ] = useMutation(DELETE_CUSTOMER_MUTATION);


  useEffect(() => {
    if(data) {
      const { businessClients } = data.getBusinessClients;
      setRows(businessClients)

    }
    if(error) console.log(error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = rows?.filter(
    (row) =>
      row.Fname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.Sname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    console.log("SELECTED ROWS ON DELETE", selectedRows)
    try {
      const response = await deleteClient({ variables: { clientIds: selectedRows }})
      const { status, message } = response.data.deleteClient;
      console.log(status, message)
      setMessage(message)
      setServerity('success')
      setOpenAlert(true)
      setSelectedRows([]);
      await refetch();
    } catch (error) {
      console.log(error);
      alert(error.message)
    }
    
  };

  const handleEdit = () => {
    const rowToEdit = rows.find((row) => row.id === selectedRows[0]);
    setEditRow(rowToEdit);
    setIsEditOpen(true);
  };

  const handleView = () => {
    const rowToView = rows.find((row) => row.id === selectedRows[0]);
    setViewRow(rowToView);
    setIsViewOpen(true)
  }

  const handleAddClient = async() => {
    setIsAddOpen(true)
  }


    return (
        <UserLayout>
                <div className="w-[99%] px-2 md:px-4  flex flex-col justify-center">
                    <div className=" space-y-6 md:flex justify-between mb-4">
                        <TableSearchBar 
                            filteredRows={filteredRows} 
                            searchTerm={searchTerm} 
                            handleSearch={handleSearch}
                            type={"customers"} 

                            />
                        <EditDeleteBtns 
                            selectedRows={selectedRows} 
                            handleDelete={handleDelete} 
                            handleEdit={handleEdit}
                            handleView={handleView}
                            handleAddClient={handleAddClient}

                            />

                      </div>
                      <div className="w-[22.5rem] md:w-full my-4 md:my-0">
                            {
                              loading ? 
                                <TableSkeleton /> : 
                                <ClientsTable  
                                filteredRows={filteredRows} 
                                handleSelectionChange={handleSelectionChange}
                                    
                                />
                              
                            }
                        </div>
                    
                    <EditCustomerForm 
                        isEditOpen={isEditOpen} 
                        setIsEditOpen={setIsEditOpen} 
                        setEditRow={setEditRow}
                        editRow={editRow}
                        refetch={refetch}
                        
                        />

                    <AddCustomerForm 
                        isAddOpen={isAddOpen} 
                        setIsAddOpen={setIsAddOpen}
                        refetch={refetch}

                        />
                      
                    <ViewCustomerDialog 
                        isViewOpen={isViewOpen}
                        viewRow={viewRow}
                        setIsViewOpen={setIsViewOpen}
                    />

                    <AlertHandler 
                      severity={severity} 
                      openAlert={openAlert} 
                      setOpenAlert={setOpenAlert} 
                      message={message} 

                      />
                </div>
        </UserLayout>
    )
}

export default ClientsPage;