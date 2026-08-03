import {  useEffect, useMemo, useState } from "react";
import UserLayout from "../components/user/userLayout";
import ClientsTable from "../components/user/clients-page/ClientsTable";
import EditCustomerForm from "../components/user/clients-page/EditCustomerForm";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import EditDeleteBtns from "../components/user/clients-page/UI/EditDeleteBtns";
import AddCustomerForm from "../components/user/clients-page/AddCustomerForm";
import { useMutation, useQuery } from "@apollo/client";
import { DELETE_CUSTOMER_MUTATION, GET_BUSSINESS_CUSTOMERS_QUERY } from "../mutations/customers";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import ViewCustomerDialog from "../components/user/clients-page/ViewCustomerDialog";
import { useAlert } from "../hooks/useAlert";


function ClientsPage(){
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [ viewRow, setViewRow ] = useState(null);
  const [ isViewOpen, setIsViewOpen ] = useState(false);

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);
  const [ deleteClient ] = useMutation(DELETE_CUSTOMER_MUTATION);

  const { notify } = useAlert();

  useEffect(() => {
    if(data) {
      const { data:businessClients } = data.getBusinessClients;
      setRows(businessClients)

    }
    if(error) console.log(error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = useMemo(() => {
    const term = searchTerm.toLowerCase();
    
    return rows.filter(row => 
      (row.Fname ?? "").toLowerCase().includes(term) ||
      (row.Sname ?? "").toLowerCase().includes(term) ||
      (row.email ?? "").toLowerCase().includes(term)
    )
  }, [ rows, searchTerm ])

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    try {
      const response = await deleteClient({ variables: { clientIds: selectedRows }})
      const { success, message } = response.data.deleteClient;

      notify(message, success ? 'success' : 'error');
      if (success) {
        setSelectedRows([]);
        await refetch();
      }

    } catch (error) {
      console.log(error);
      notify(error.message, 'error');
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
                <div className=" px-2 md:px-4  flex flex-col justify-center">
                    <div className="space-y-6 md:space-y-0 md:flex items-center justify-between px-5 mb-4">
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
                </div>
        </UserLayout>
    )
}

export default ClientsPage;
