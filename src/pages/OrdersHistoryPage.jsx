import { useQuery, useMutation } from "@apollo/client";
import { useState, useEffect, useMemo } from "react";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import UserLayout from "../components/user/userLayout";
import { GET_BUSSINESS_ORDERS_QUERY, DELETE_CUSTOMER_ORDER_MUTATION, } from "../mutations/orders";
import { ScaleLoadingSpinner } from "../components/user/UI/LoadingSpinner";
import DeleteBtn from "../components/user/history-page/UI/DeleteBtn";
import HistoryTable from "../components/user/history-page/HistoryTable";
import { useAlert } from "../hooks/useAlert";

function OrdersHistoryPage() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
  const [ deleteOrder, { loading: deleteLoading} ] = useMutation(DELETE_CUSTOMER_ORDER_MUTATION);

  const { notify } = useAlert();

  useEffect(() => {
    if(data) {
      const { data:businessOrders } = data.getBusinessOrders;
      const orders = businessOrders.filter(order => order.completionStatus === 'Complete')
      setRows(orders)
    }

    if (error) notify(error.message, 'error');

  }, [data, error, notify])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return rows?.filter(
        (row) =>
          row.client.Fname.toLowerCase().includes(term) ||
          row.client.Sname.toLowerCase().includes(term) ||
          row.client.email.toLowerCase().includes(term) ||
          row.client.phone.toLowerCase().includes(term) ||
          row.item.toLowerCase().includes(term)
      );
  }, [ searchTerm, rows ])


  const handleSelectionChange = (ids) => {
    setSelectedRows(ids);
  };

  const handleDelete = async () => {
    try {
      const response = await deleteOrder({ variables: { orderIds: selectedRows }})
      const { success, message } = response.data.deleteOrder;
      
      notify(message, success ? 'success': 'error');
      if (success) {
        setSelectedRows([]);
        await refetch();
      }
    } catch (error) {
      console.log(error);
      notify(error.message, 'error');
    }
    
  };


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
                    <DeleteBtn
                        selectedRows={selectedRows}
                        handleDelete={handleDelete}

                        />
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    {
                    loading ?
                        <TableSkeleton /> :
                        <HistoryTable
                        filteredRows={filteredRows}
                        handleSelectionChange={handleSelectionChange}

                        />

                    }
                </div>

                {
                deleteLoading && <ScaleLoadingSpinner loading={deleteLoading} />
                }
            </div>
        </UserLayout>
    )
}

export default OrdersHistoryPage;
