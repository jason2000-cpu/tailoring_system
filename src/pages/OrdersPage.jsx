import { useQuery, useMutation } from "@apollo/client";
import { useState, useEffect } from "react";
import AddOrderForm from "../components/user/orders-page/AddOrderForm";
import EditDeleteAddBtns from "../components/user/orders-page/UI/EditDeleteAddBtns";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import OrdersTable from "../components/user/orders-page/OrdersTable";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import UserLayout from "../components/user/userLayout";
import { GET_BUSSINESS_ORDERS_QUERY, DELETE_CUSTOMER_ORDER_MUTATION } from "../mutations/ordersMutations";
// import EditOrderForm from "../components/user/orders-page/EditOrderForm";
import AddPaymentForm from "../components/user/orders-page/AddPaymentForm";
import AlertHandler from "../components/AlertHandler";
import ConfirmationDialog from "../components/user/orders-page/UI/ConfirmationDialog";

function OrdersPage() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setServerity ] = useState('');
  const [ confirmDialogOpen, setconfirmDialogOpen ] = useState(false);
  const [ rowToMarkComplete, setRowToMarkComplete ] = useState({}) 
  // const [isEditOpen, setIsEditOpen] = useState(false);
  // const [editRow, setEditRow] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [ isAddPaymentOpen, setIsAddPaymentOpen ] = useState(false);
  const [ addPaymentRow, setAddPaymentRow ] = useState({});

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
  const [ deleteOrder ] = useMutation(DELETE_CUSTOMER_ORDER_MUTATION);


  useEffect(() => {
    if(data) {
      const { businessOrders } = data.getBusinessOrders;
      console.log("BUSINESS ORDERS:::::", businessOrders)
      const orders = businessOrders.filter(order => order.completionStatus !== 'Complete')
      console.log("INCOMPLETE ORDERS >>>", orders);
      setRows(orders)

    }
    if(error) console.log("Error getting business orders >>", error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = rows?.filter(
    (row) =>
      row.client.Fname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.client.Sname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.client.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    try {
      const response = await deleteOrder({ variables: { orderIds: selectedRows }})
      const { status, message } = response.data.deleteOrder;
      console.log(status, message)
      setMessage(message)
      setServerity('success')
      setOpenAlert(true)
      // alert(message)
      setSelectedRows([]);
      await refetch();
    } catch (error) {
      console.log(error);
      alert(error.message)
    }
    
  };

  const handleAddPayment = (row) => {
    setAddPaymentRow(row);
    setIsAddPaymentOpen(true)
  }

  const handlOpenConfirmDialog = () => {
    const rowToMark = rows.find((row) => row.id === selectedRows[0]);
    setRowToMarkComplete(rowToMark);
    setconfirmDialogOpen(true);

  }

  const handleEdit = () => {
    const rowToEdit = rows.find((row) => row.id === selectedRows[0]);
    console.log(rowToEdit)
    // setEditRow(rowToEdit);
    // setIsEditOpen(true);
  };

  const handleAddOrder = async() => {
    setIsAddOpen(true)
  }
    return (
        <UserLayout>
                <div className="px-2 md:px-4 flex flex-col justify-center">
                    <div className="space-y-4 md:space-y-0 md:flex justify-between mb-4">
                        <TableSearchBar 
                            filteredRows={filteredRows} 
                            searchTerm={searchTerm} 
                            handleSearch={handleSearch}
                            type={"orders"}

                            />
                        <EditDeleteAddBtns 
                            selectedRows={selectedRows} 
                            handleDelete={handleDelete} 
                            handleEdit={handleEdit}
                            handleAddOrder={handleAddOrder}
                            handlOpenConfirmDialog={handlOpenConfirmDialog}
                            />
                    </div>
                    <div className=" my-4 md:my-0">
                      {
                        loading ? 
                          <TableSkeleton /> : 
                          <OrdersTable  
                            filteredRows={filteredRows} 
                            handleSelectionChange={handleSelectionChange}
                            handleAddPayment={handleAddPayment}
                              
                          />
                        
                      }
                    </div>
                    
                    {/* <EditOrderForm 
                        isEditOpen={isEditOpen} 
                        setIsEditOpen={setIsEditOpen} 
                        setEditRow={setEditRow}
                        editRow={editRow}
                        refetch={refetch}
                        
                        /> */}
                      
                    <AddPaymentForm
                        isAddPaymentOpen={isAddPaymentOpen}
                        setIsAddPaymentOpen={setIsAddPaymentOpen}
                        refetch={refetch}
                        addPaymentRow={addPaymentRow}
                        />

                    <ConfirmationDialog
                      rowToMarkComplete={rowToMarkComplete}
                      confirmDialogOpen={confirmDialogOpen}
                      setconfirmDialogOpen ={setconfirmDialogOpen}

                    />

                    <AddOrderForm 
                        isAddOpen={isAddOpen} 
                        setIsAddOpen={setIsAddOpen}
                        refetch={refetch}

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

export default OrdersPage;
