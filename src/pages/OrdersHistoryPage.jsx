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

    if (error) notify(error, 'error');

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
            <div className="w-[99%] px-2 md:px-4 flex flex-col justify-center">
                <div className="space-y-4 md:space-y-0 md:flex justify-between mb-4">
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
                <div className="w-[22.5rem] md:w-full my-4 md:my-0">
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
