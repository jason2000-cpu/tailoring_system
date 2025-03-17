import { useEffect } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions 
} from '@mui/material';
import { ADD_PAYMENT_MUTATION } from "../../../mutations/ordersMutations";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { GET_BUSINESS_INCOME_QUERY } from "../../../mutations/incomeMutations";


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
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <div className="w-full">
                            <TextField
                                label="Total Amount"
                                fullWidth
                                required
                                margin="dense"
                                {...register('payments.totalAmount', { 
                                    required: 'Paid Amount required.',
                                    valueAsNumber: true,
                                    validate: (value) => Number.isInteger(value) || 'Must be a Number'
                                    })}
                            />
                            {errors.payments?.totalAmount && <p className="text-[12px] text-[#ff0000a1]">{errors.payments.totalAmount.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Paid Amount"
                                fullWidth
                                required
                                margin="dense"
                                {...register('payments.paidAmount', { 
                                    required: 'Paid Amount required.',
                                    valueAsNumber: true,
                                    validate: (value) => Number.isInteger(value) || 'Must be a Number'
                                    })}
                            />
                            {errors.payments?.paidAmount && <p className="text-[12px] text-[#ff0000a1]">{errors.payments.paidAmount.message}</p>}
                        </div>
                    </div>           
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