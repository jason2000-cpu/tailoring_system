import PropTypes from "prop-types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions 
} from '@mui/material';
import { useState } from "react";
import PaymentsForm from "./PaymentsForm";
import { useMutation } from "@apollo/client";
import { UPDATE_CUSTOMER_ORDER_MUTATION } from "../../../mutations/ordersMutations";
import SearchClientInput from "./UI/SearchClientInput";
import AlertHandler from "../../AlertHandler";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";


function EditOrderForm({ setIsEditOpen, refetch, editRow, isEditOpen}) {
    const [ openPayments, setOpenPayments ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setServerity ] = useState('')
    const [selectedCustomer, setSelectedCustomer ] = useState({ 
        label: `${editRow?.client.Fname} ${editRow?.client.Sname}`,
        value: editRow?.clientId
    });
    const [ updateOrder, { loading }] = useMutation(UPDATE_CUSTOMER_ORDER_MUTATION); 
    const { 
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({ defaultValues: {
        ...editRow, 
        collectionDate: editRow?.collectionDate.split("T")[0], 
        customerId: editRow?.clientId
    } })
    
    useEffect(()=> {
        reset(editRow)
    }, [editRow, reset])

    const onSubmit = async (data) => {
        if(!selectedCustomer) {
            alert('Please select a client')
            return;
        }
        try {
            const response = await updateOrder({ variables: {
                input: {
                    item: data.item,
                    completionStatus: data.completionStatus,
                    description: data.description, 
                    collectionDate: new Date(data.collectionDate), 
                    clientId: Number(selectedCustomer.value),
                    payments: {
                        totalAmount: data.payments.totalAmount,
                        amountPaid: data.payments.amountPaid
                    }
                }
            }})
            console.log(response)
            const { status, message }  = response.data.addOrder;
            if (status === "Success") {
                reset();
                setMessage(message)
                setServerity("success");
                setOpenAlert(true)
                await refetch();
                setIsEditOpen(false)
            } else {
                setMessage(message);
                setServerity("error")
            }

            // alert(message)
        } catch (error) {
            console.log(error.message)
            alert(error.message)
        }
      }

    return (
        <div>
            <Dialog fullWidth={true} maxWidth={"sm"} open={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <DialogTitle>Edit Customer Order</DialogTitle>
                <DialogContent>
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <SearchClientInput  
                            register={register}
                            onValueChange={(client)=> setSelectedCustomer(client)}
                            />
                        <div>
                            <TextField
                                label="Item Name"
                                fullWidth
                                required
                                margin="dense"
                                {...register('item', { required: 'Item name is required.'})}
                            />
                            {errors.item && <p className="text-[12px] text-[#ff0000a1]">{errors.item.message}</p>}
                        </div>
                    </div>
                    <div>
                        <textarea 
                            className="border w-full my-2 rounded h-24 p-2" 
                            placeholder="(optional) Order Description here... " 
                            {...register('description')}
                            />
                    </div>
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <TextField
                                label="Collection Date"
                                type="date"
                                fullWidth
                                margin="dense"
                                {...register('collectionDate', { required: 'Enter a  Date' })}
                            />
                            {errors.collectionDate && <p className="text-[12px] text-[#ff0000a1]">{errors.collectionDate.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Completion Status"
                                fullWidth
                                required
                                margin="dense"
                                {...register('completionStatus', { required: 'Customer phone number is required.'})}
                            />
                            {errors.completionStatus && <p className="text-[12px] text-[#ff0000a1]">{errors.completionStatus.message}</p>}

                        </div>
                    </div>
                    <Button onClick={() => setOpenPayments(!openPayments)}>
                        {
                            openPayments ? 'Remove Payments' : 'Add Payments'
                        }
                    </Button>
                    {
                        openPayments && <PaymentsForm register={register} errors={errors} />
                    }
                </DialogContent>
                <DialogActions>
                <Button onClick={() => setIsEditOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                    Save
                </Button>
                </DialogActions>

                { loading && <ScaleLoadingSpinner loading={loading} /> }
            </Dialog>
            <AlertHandler severity={severity} openAlert={openAlert} setOpenAlert={setOpenAlert} message={message} />
        </div>
    )
}

EditOrderForm.propTypes = {
    isEditOpen: PropTypes.bool.isRequired,
    setIsEditOpen: PropTypes.func.isRequired,
    editRow: PropTypes.object.isRequired,
    refetch: PropTypes.func.isRequired
}

export default EditOrderForm;