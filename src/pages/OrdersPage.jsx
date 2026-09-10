import { useQuery, useMutation } from "@apollo/client";
import { useState, useEffect, useMemo } from "react";
import AddOrderForm from "../components/user/orders-page/AddOrderForm";
import ActionButtonRow from "../components/UI/ActionButtonRow";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import OrdersTable from "../components/user/orders-page/OrdersTable";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import UserLayout from "../components/user/userLayout";
import { GET_BUSSINESS_ORDERS_QUERY, DELETE_CUSTOMER_ORDER_MUTATION } from "../mutations/orders";
import AddPaymentForm from "../components/user/orders-page/AddPaymentForm";
import ConfirmationDialog from "../components/user/orders-page/UI/ConfirmationDialog";
import { useAlert } from "../hooks/useAlert";

function OrdersPage() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);

  const [ confirmDialogOpen, setconfirmDialogOpen ] = useState(false);
  const [ rowToMarkComplete, setRowToMarkComplete ] = useState({})
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [ isAddPaymentOpen, setIsAddPaymentOpen ] = useState(false);
  const [ addPaymentRow, setAddPaymentRow ] = useState({});

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
  const [ deleteOrder ] = useMutation(DELETE_CUSTOMER_ORDER_MUTATION);

  const { notify } = useAlert();

  useEffect(() => {
    if(data) {
      const { data:businessOrders } = data.getBusinessOrders;
      const orders = businessOrders.filter(order => order.completionStatus !== 'Complete')
      setRows(orders)

    }
    if(error) console.log("Error getting business orders >>", error)
  }, [data, error])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return rows.filter(row => 
      (row.client.Fname ?? "").toLowerCase().includes(term) ||
      (row.client.Sname ?? "").toLowerCase().includes(term) ||
      (row.client.email ?? "").toLowerCase().includes(term) ||
      (row.client.phone ?? "").toLowerCase().includes(term) ||
      (row.item ?? "").toLowerCase().includes(term)
    )
  }, [ rows, searchTerm ])

  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    try {
      const response = await deleteOrder({ variables: { orderIds: selectedRows }})
      const { success, message } = response.data.deleteOrder;
      notify(message, success ? 'success' : 'error');
      setSelectedRows([]);
      await refetch();
    } catch (error) {
      console.log(error);
      notify(error.message, 'error');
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

  const handleAddOrder = async() => {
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
                            type={"orders"}

                            />
                        <ActionButtonRow
                            onDelete={handleDelete}
                            deleteDisabled={selectedRows?.length === 0}
                            middleActions={[
                                { label: "Mark Complete", onClick: handlOpenConfirmDialog, disabled: selectedRows?.length !== 1 },
                            ]}
                            onAdd={handleAddOrder}
                            addLabel="Add Order"
                            />
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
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
                  
                </div>
        </UserLayout>
    )
}

export default OrdersPage;
