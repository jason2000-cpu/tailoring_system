import { useQuery, useMutation } from "@apollo/client";
import { useState, useEffect } from "react";
import TableSearchBar from "../components/user/clients-page/UI/TableSearchBar";
import TableSkeleton from "../components/user/UI/TableSkeleton";
import UserLayout from "../components/user/userLayout";
import { GET_BUSSINESS_ORDERS_QUERY, DELETE_CUSTOMER_ORDER_MUTATION, } from "../mutations/ordersMutations";
import AlertHandler from "../components/AlertHandler";
import { ScaleLoadingSpinner } from "../components/user/UI/LoadingSpinner";
import DeleteBtn from "../components/user/history-page/UI/DeleteBtn";
import HistoryTable from "../components/user/history-page/HistoryTable";

function OrdersHistoryPage() {
  const [rows, setRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setServerity ] = useState('')

  const { data, loading, error, refetch } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
  const [ deleteOrder, { loading: deleteLoading} ] = useMutation(DELETE_CUSTOMER_ORDER_MUTATION);


  useEffect(() => {
    if(data) {
      const { businessOrders } = data.getBusinessOrders;
      // console.log("BUSINESS ORDERS:::::", businessOrders)
      const orders = businessOrders.filter(order => order.completionStatus === 'Complete')
      setRows(orders)

    }
    if(error) console.log(error)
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
      setSelectedRows([]);
      await refetch();
    } catch (error) {
      console.log(error);
      alert(error.message)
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

                <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message} 

                />
                
                {
                deleteLoading && <ScaleLoadingSpinner loading={deleteLoading} />
                }
            </div>
        </UserLayout>
    )
}

export default OrdersHistoryPage;