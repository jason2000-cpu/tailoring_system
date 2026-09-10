import { useEffect, useState } from "react";
import AdminLayout from "../components/admin/AdminLayout";
import StatsCards from "../components/admin/StatsCards";
import UsersTable from "../components/admin/UsersTable";
import { useMutation, useQuery } from "@apollo/client";
import { FETCH_ALL_USERS_QUERY, DELTE_USERS_MUTATION } from "../mutations/user";
import ActionButtonRow from "../components/UI/ActionButtonRow";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import AddUserForm from "../components/admin/AddUserForm";
import EditUserForm from "../components/admin/EditUserForm";
import { useAlert } from "../hooks/useAlert";


function AdminDashboard() {
    const [ rows, setRows ] = useState([]);
    const [ searchTerm, setSearchTerm ] = useState('');
    const [ selectedRows, setSelectedRows ] = useState([])
    const [ isAddOpen, setIsAddOpen ] = useState(false);
    const [ isEditOpen, setIsEditOpen ] = useState(false);
    const [ editRow, setEditRow ] = useState({});
    const { data, loading, error, refetch } = useQuery(FETCH_ALL_USERS_QUERY);
    const [ deleteUser ] = useMutation(DELTE_USERS_MUTATION)
    const { notify } = useAlert();


    useEffect(() => {
        if(data) {
          const { users } = data.users;
          setRows(users)
    }
    if(error) console.log(error)
    }, [data, error])

    const filterAdmin = rows.filter( row => row.role !== 'ADMIN');

    const filteredRows = filterAdmin?.filter(
        (row) =>
          row.Fname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.Sname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.business?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      const handleSelectionChange = (ids) => {
        setSelectedRows(ids);
      };
    
      const handleDelete = async () => {
        try {
          const response = await deleteUser({ variables: { userIds: selectedRows }})
          const { status, message } = response.data.deleteUser;
          notify(message, status === 'Success' ? 'success' : 'error');
          setSelectedRows([]);
          await refetch();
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

      const handleSearch = (e) => {
        setSearchTerm(e.target.value);
      };

      const handleAddUser = () => {
        setIsAddOpen(true)
      }

    return (
        <AdminLayout>
            <div className="p-4 md:p-6 space-y-6">
                <StatsCards usersTotal={rows?.length} loading={loading} />
                <div className="space-y-4">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                        <TableSearchBar
                            filteredRows={filteredRows}
                            searchTerm={searchTerm}
                            handleSearch={handleSearch}
                            type="users"
                            />
                        <ActionButtonRow
                            onDelete={handleDelete}
                            deleteDisabled={selectedRows?.length === 0}
                            middleActions={[
                                { label: "Edit", onClick: handleEdit, disabled: selectedRows?.length !== 1 },
                            ]}
                            onAdd={handleAddUser}
                            addLabel="Add User"
                            />
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                      {
                        loading ?
                          <TableSkeleton /> :
                          <UsersTable
                              filteredRows={filteredRows}
                              handleSelectionChange={handleSelectionChange}
                          />
                      }
                    </div>

                    <AddUserForm
                        isAddOpen={isAddOpen}
                        setIsAddOpen={setIsAddOpen}
                        refetch={refetch}

                    />

                    <EditUserForm
                        isEditOpen={isEditOpen}
                        setIsEditOpen={setIsEditOpen}
                        editRow={editRow}
                        refetch={refetch}
                    />
                </div>
            </div>
        </AdminLayout>
    )
}

export default AdminDashboard;
