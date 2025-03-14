import { useEffect, useState } from "react";
import AdminLayout from "../components/admin/AdminLayout";
import StatsCards from "../components/admin/StatsCards";
import UsersTable from "../components/admin/UsersTable";
import { useMutation, useQuery } from "@apollo/client";
import { FETCH_ALL_USERS_QUERY, DELTE_USERS_MUTATION } from "../mutations/userMutations";
import AddEditDeleteBtns from "../components/admin/UI/AddEditDeleteBtns";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import AddUserForm from "../components/admin/AddUserForm";
import EditUserForm from "../components/admin/EditUserForm";


function AdminDashboard() {
    const [ rows, setRows ] = useState([]);
    const [ searchTerm, setSearchTerm ] = useState('');
    const [ selectedRows, setSelectedRows ] = useState([])
    const [ isAddOpen, setIsAddOpen ] = useState(false);
    const [ isEditOpen, setIsEditOpen ] = useState(false);
    const [ editRow, setEditRow ] = useState({});
    const { data, error, refetch } = useQuery(FETCH_ALL_USERS_QUERY);
    const [ deleteUser ] = useMutation(DELTE_USERS_MUTATION)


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
        console.log(selectedRows)
        try {
          const response = await deleteUser({ variables: { userIds: selectedRows }})
          const { status, message } = response.data.deleteUser;
          console.log(status, message)
          alert(message)
          setSelectedRows([]);
          await refetch();
        } catch (error) {
          console.log(error);
          alert(error.message)
        }
        
      };
      
      const handleEdit = () => {
        const rowToEdit = rows.find((row) => row.id === selectedRows[0]);
        console.log("ROW TO EDIT:::", rowToEdit)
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
            <div className="m-2 md:m-4">
                <StatsCards usersTotal={rows?.length} />
                <div>
                    <div className="space-y-4 md:space-y-0 md:flex justify-between py-4">
                        <TableSearchBar
                            filteredRows={filteredRows}
                            searchTerm={searchTerm}
                            handleSearch={handleSearch}
                            type="users"
                            />
                        <AddEditDeleteBtns 
                            selectedRows={selectedRows} 
                            handleDelete={handleDelete} 
                            handleEdit={handleEdit} 
                            handleAddUser={handleAddUser}

                            />
                    </div>
                    <div>
                        <div className="w-[22.5rem] md:w-full my-4 md:my-0">
                          <UsersTable
                              filteredRows={filteredRows}
                              handleSelectionChange={handleSelectionChange}
                          />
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
            </div>
        </AdminLayout>
    )
}

export default AdminDashboard;