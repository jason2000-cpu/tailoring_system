import {  useEffect, useMemo, useState } from "react";
import UserLayout from "../components/user/userLayout";
import ClientsTable from "../components/user/clients-page/ClientsTable";
import EditCustomerForm from "../components/user/clients-page/EditCustomerForm";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import ActionButtonRow from "../components/UI/ActionButtonRow";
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
                <div className="p-4 md:p-6 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                        <TableSearchBar
                            filteredRows={filteredRows}
                            searchTerm={searchTerm}
                            handleSearch={handleSearch}
                            type={"customers"}

                            />
                        <ActionButtonRow
                            onDelete={handleDelete}
                            deleteDisabled={selectedRows?.length === 0}
                            middleActions={[
                                { label: "View", onClick: handleView, disabled: selectedRows?.length !== 1, color: "secondary" },
                                { label: "Edit", onClick: handleEdit, disabled: selectedRows?.length !== 1 },
                            ]}
                            onAdd={handleAddClient}
                            addLabel="Add Client"
                            />

                      </div>
                      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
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
