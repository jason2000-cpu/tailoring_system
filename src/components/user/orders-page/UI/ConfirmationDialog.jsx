import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import ConfirmDialog from "../../../UI/ConfirmDialog";
import { GET_BUSSINESS_ORDERS_QUERY, UPDATE_CUSTOMER_ORDER_MUTATION } from "../../../../mutations/orders";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../../mutations/customers";
import { GET_LAST_30D_INCOME } from "../../../../mutations/income";
import { useAlert } from "../../../../hooks/useAlert";


function ConfirmationDialog({rowToMarkComplete,  confirmDialogOpen, setconfirmDialogOpen }) {
    const { refetch: refreshIncome }  = useQuery(GET_LAST_30D_INCOME);
    const { refetch: refreshOrders } = useQuery(GET_BUSSINESS_ORDERS_QUERY);
    const { refetch: refreshCustomers } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY)
    const [ updateOrder, { loading }] = useMutation(UPDATE_CUSTOMER_ORDER_MUTATION);
    const { notify } = useAlert();

    const payments = rowToMarkComplete?.payments;


    const handlMarkComplete = async () => {

        try {
          const response = await updateOrder({ variables: {
            input: { orderId: rowToMarkComplete.id, completionStatus: 'Complete'}
          }})
          const { success, message } = response.data.updateOrder;

          notify(message, success ? 'success' : 'error');
          if (success) {
            await refreshIncome();
            await refreshCustomers();
            await refreshOrders();
          }

        } catch(error) {
          console.log(error.message);
          notify(error.message, 'error');
        } finally {
            setconfirmDialogOpen(false)
        }

      }
      const isPaymentFull = payments && payments?.totalAmount !== 0 && payments.totalAmount === payments.paidAmount;

    return (
        <ConfirmDialog
            open={confirmDialogOpen}
            onClose={() => setconfirmDialogOpen(false)}
            title="Confirm Completion"
            onConfirm={handlMarkComplete}
            showConfirm={isPaymentFull}
            loading={loading}
        >
            {
                !payments || payments?.totalAmount === 0 ?
                'This order has no payments.'
                :
                payments.totalAmount !== payments.paidAmount ?
                'This Order has pending payments.'
                :
                'Are you sure you want to mark this order as complete?'
            }
        </ConfirmDialog>
    )
}

ConfirmationDialog.propTypes = {
    confirmDialogOpen: PropTypes.bool.isRequired,
    setconfirmDialogOpen: PropTypes.func.isRequired,
    rowToMarkComplete: PropTypes.object.isRequired
}

export default ConfirmationDialog;
