import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions 
} from '@mui/material';
import { useMutation } from "@apollo/client";
import { UPDATE_BUSINESS_EXPENSE_MUTATION } from "../../../../mutations/expensesMutations";
import AlertHandler from "../../../AlertHandler";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";


function EditExpenseForm({ setIsEditOpen, refetch, editRow, isEditOpen }) {
    const [ updateExpense, { loading }] = useMutation(UPDATE_BUSINESS_EXPENSE_MUTATION);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const { 
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({ defaultValues: {
        ...editRow
    } })
    
    useEffect(()=> {
        reset(editRow)
    }, [editRow, reset])

    const onSubmit = async (data) => {
        try {
            const response = await updateExpense({ 
                variables: {
                    expenseId: Number(data.id),
                    ...data
                 }
            })
            const { status, message }  = response.data.updateExpense;
            if (status === "Success") {
                reset();
                setMessage(message)
                setOpenAlert(true);
                setSeverity('success')
                await refetch();
                setIsEditOpen(false)
            }

        } catch (error) {
            console.log(error.message)
            setMessage(error.message)
            setOpenAlert(true);
            setSeverity('error')
        }
      }

    return (
        <div>
            <Dialog fullWidth={true} maxWidth={"sm"} open={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <DialogTitle>Edit Expense</DialogTitle>
                <DialogContent>
                <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <TextField
                                label="Category"
                                fullWidth
                                required
                                margin="dense"
                                {...register('category', { required: 'Category is required.'})}
                            />
                            {errors.category && <p className="text-[12px] text-[#ff0000a1]">{errors.category.message}</p>}
                        </div>

                        <div>
                            <TextField
                                label="Amount"
                                fullWidth
                                margin="dense"
                                {...register('amount', { 
                                    required: 'Amount required.',
                                    valueAsNumber: true,
                                    validate: (value) => Number.isInteger(value) || 'Must be a Number'
                                    })}
                            />
                            {errors.amount && <p className="text-[12px] text-[#ff0000a1]">{errors.amount.message}</p>}
                        </div>
                    </div>
                    <div>
                        <textarea 
                            className="border w-full my-2 rounded h-24 p-2" 
                            placeholder="(optional) Income Description here... " 
                            {...register('description')}
                            />
                    </div>
                </DialogContent>
                <DialogActions>
                <Button onClick={() => setIsEditOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                    Save
                </Button>
                </DialogActions>

                {loading && <ScaleLoadingSpinner loading={loading} /> }
            </Dialog>
            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message} 

                />
        </div>
    )
}

EditExpenseForm.propTypes = {
    isEditOpen: PropTypes.bool.isRequired,
    setIsEditOpen: PropTypes.func.isRequired,
    editRow: PropTypes.object.isRequired,
    refetch: PropTypes.func.isRequired
}

export default EditExpenseForm;