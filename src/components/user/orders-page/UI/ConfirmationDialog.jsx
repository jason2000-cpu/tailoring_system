import { useState } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from "@mui/material";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";
import { GET_BUSSINESS_ORDERS_QUERY, UPDATE_CUSTOMER_ORDER_MUTATION } from "../../../../mutations/ordersMutations";
import AlertHandler from "../../../AlertHandler";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../../mutations/customersResolvers";
import { GET_LAST_30D_INCOME } from "../../../../mutations/incomeMutations";


function ConfirmationDialog({rowToMarkComplete,  confirmDialogOpen, setconfirmDialogOpen }) {
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setServerity ] = useState('');
    const { refetch: refreshIncome }  = useQuery(GET_LAST_30D_INCOME);
    const { refetch: refreshOrders } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
    const { refetch: refreshCustomers } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY)
    const [ updateOrder, { loading }] = useMutation(UPDATE_CUSTOMER_ORDER_MUTATION);

    const payments = rowToMarkComplete?.payments;


    const handlMarkComplete = async () => {
        
        try {
          const response = await updateOrder({ variables: {
            input: { orderId: Number(rowToMarkComplete.id), completionStatus: 'Complete'}
          }})
          const { status, message } = response.data.updateOrder;
          if(status === "Success") {
            await refreshIncome();
            await refreshCustomers();
            await refreshOrders();
            setMessage('Order Marked Complete')
            setServerity('success')
            setOpenAlert(true);
          } else {
            setMessage(message)
            setServerity('error')
            setOpenAlert(true);
          }
          
        } catch(error) {
          console.log(error.message);
          setMessage(error.message)
          setServerity('error')
          setOpenAlert(true)
        } finally {
            setconfirmDialogOpen(false)
        }
    
      }
      const isPaymentFull = payments && payments?.totalAmount !== 0 && payments.totalAmount === payments.paidAmount;

    return (
        <Dialog open={confirmDialogOpen} onClose={()=> setconfirmDialogOpen(false)} >
            <DialogTitle>Confirm Completion</DialogTitle>
            <DialogContent>
                {
                    !payments || payments?.totalAmount === 0 ? 
                    'This order has no payments.' 
                    : 
                    payments.totalAmount !== payments.paidAmount ? 
                    'This Order has pending payments.' 
                    :
                    'Are you sure you want to mark this order as complete?'
                }
            </DialogContent>
            <DialogActions>
                <Button 
                    sx={{ paddingX: 1, paddingY: 0 }} 
                    onClick={()=> setconfirmDialogOpen(false)} 
                    color="secondary"
                    >
                    Cancel
                </Button>
                <Button 
                    onClick={handlMarkComplete} 
                    sx={{ paddingX: 1, paddingY: 0, display: `${!isPaymentFull && 'none'}`}} 
                    variant="outlined" 
                    color="primary"
                    >
                    Confirm
                </Button>
            </DialogActions>
            {
                loading && <ScaleLoadingSpinner loading={loading} />
            }

            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message} 

                />
        </Dialog>
    )
}

ConfirmationDialog.propTypes = {
    confirmDialogOpen: PropTypes.bool.isRequired,
    setconfirmDialogOpen: PropTypes.func.isRequired,
    handlMarkComplete: PropTypes.func.isRequired,
    rowToMarkComplete: PropTypes.object.isRequired
    
}

export default ConfirmationDialog;