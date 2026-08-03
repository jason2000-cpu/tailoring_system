import { useEffect } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { useForm } from "react-hook-form";
import { 
    Dialog,DialogTitle,
    Button,DialogActions,  
    DialogContent
} from '@mui/material';
import { ADD_PAYMENT_MUTATION } from "../../../mutations/payments";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { GET_BUSINESS_INCOME_QUERY } from "../../../mutations/income";
import PaymentsForm from "./PaymentsForm";
import { useAlert } from "../../../hooks/useAlert";


function AddPaymentForm({ isAddPaymentOpen, setIsAddPaymentOpen, addPaymentRow, refetch }){
    const { refetch: refreshIncome } = useQuery(GET_BUSINESS_INCOME_QUERY)
    const [ addPayment, { loading }] = useMutation(ADD_PAYMENT_MUTATION);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {...addPaymentRow}
    })

    const { notify } = useAlert();

    useEffect(()=> {
        reset(addPaymentRow);
    }, [addPaymentRow, reset])

    const onSubmit = async(data) => {
        const { totalAmount, paidAmount } = data.payments;
        try {
            const response = await addPayment({ variables: {
                orderId: data.id,
                totalAmount: totalAmount,
                paidAmount: paidAmount
            }})
            
            const { success, message } = response.data.addPayment;

            notify(message, success ? 'success' : 'error');

            if (success) {
                reset();
                await refetch();
                totalAmount === paidAmount  && await refreshIncome();
                setIsAddPaymentOpen(false);
            }
        } catch(error) {
            console.log(error);
            notify(error.message, 'error');
        }
    }
    return (
        <Dialog fullWidth={true} maxWidth={"sm"} open={isAddPaymentOpen} onClose={() => setIsAddPaymentOpen(false)}>
            <DialogTitle>Add Customer Order</DialogTitle>
            <DialogContent>
                <div>
                    <PaymentsForm register={register} errors={errors} />
                </div>
            </DialogContent>
            <DialogActions>
            <Button onClick={() => setIsAddPaymentOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                Save
            </Button>
            </DialogActions>

            { loading && <ScaleLoadingSpinner loading={loading} /> }

        </Dialog>
    )
}

AddPaymentForm.propTypes = {
    isAddPaymentOpen: PropTypes.bool.isRequired,
    setIsAddPaymentOpen: PropTypes.func.isRequired,
    addPaymentRow: PropTypes.object.isRequired,
    refetch: PropTypes.func.isRequired
}

export default AddPaymentForm;
