import { useEffect } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { useForm } from "react-hook-form";
import { 
    Dialog,DialogTitle,
    Button,DialogActions,  
    DialogContent
} from '@mui/material';
import { ADD_PAYMENT_MUTATION } from "../../../mutations/ordersMutations";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { GET_BUSINESS_INCOME_QUERY } from "../../../mutations/incomeMutations";
import PaymentsForm from "./PaymentsForm";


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

    useEffect(()=> {
        reset(addPaymentRow);
    }, [addPaymentRow, reset])

    const onSubmit = async(data) => {
        const { totalAmount, paidAmount } = data.payments;
        try {
            const response = await addPayment({ variables: {
                orderId: Number(data.id),
                totalAmount: totalAmount,
                paidAmount: paidAmount
            }})
            
            const { status, message } = response.data.addPayment;
            if(status === 'Success') {
                if (totalAmount === paidAmount ) await refreshIncome();
                alert(message);
                reset();
                await refetch();
                setIsAddPaymentOpen(false)
            }
        } catch(error) {
            console.log(error);
            alert(error.message);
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