import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions,
    Select, MenuItem,
    FormControl, InputLabel
} from '@mui/material';
import { useState } from "react";
import PaymentsForm from "./PaymentsForm";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_CUSTOMER_ORDER_MUTATION } from "../../../mutations/ordersMutations";
import SearchClientInput from "./UI/SearchClientInput";
import AlertHandler from "../../AlertHandler";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../mutations/customersResolvers";


function AddOrderForm({ setIsAddOpen, refetch, isAddOpen}) {
    const { refetch: refreshCustomers } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY)
    const [ openPayments, setOpenPayments ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const [selectedCustomer, setSelectedCustomer ] = useState(null);
    const [ addOrder, { loading }] = useMutation(ADD_CUSTOMER_ORDER_MUTATION);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const onSubmit = async (data) => {
        if(!selectedCustomer) {
            alert('Please select a client')
            return;
        }
        try {
            const response = await addOrder({ variables: {
                input: {
                    ...data, 
                    collectionDate: new Date(data.collectionDate), 
                    customerId: Number(selectedCustomer.value)
                }
            }})
            // console.log(response)
            const { status, message }  = response.data.addOrder;
            if (status === "Success") {
                reset();
                setMessage(message)
                setOpenAlert(true);
                setSeverity('success')
                await refetch();
                await refreshCustomers()
                setIsAddOpen(false)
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
            <Dialog fullWidth={true} maxWidth={"sm"} open={isAddOpen} onClose={() => setIsAddOpen(false)}>
                <DialogTitle>Add Customer Order</DialogTitle>
                <DialogContent >
                    <div className="md:grid grid-cols-2 gap-10 pt-2 mb-1">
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
                                shrink
                                label="Collection Date"
                                type="date"
                                fullWidth
                                margin="dense"
                                {...register('collectionDate', { required: 'Enter a  Date' })}
                            />
                            {errors.collectionDate && <p className="text-[12px] text-[#ff0000a1]">{errors.collectionDate.message}</p>}
                        </div>
                        <div className="w-full">
                            <FormControl fullWidth sx={{ marginTop: "9px"}}>
                                <InputLabel id="completion-status" className="z-10">Completion Status</InputLabel>
                                <Select
                                    labelId="completion-status"
                                    id="completionStatus"
                                    {...register("completionStatus", { required: "Completion Status is required" })}
                                    defaultValue=""
                                >
                                <MenuItem value="Pending">Pending</MenuItem>
                                <MenuItem value="InProgress">In Progress</MenuItem>
                                <MenuItem value="Complete">Complete</MenuItem>
                                </Select>
                            </FormControl>
                            {errors.completionStatus && (
                                <p className="text-[12px] text-[#ff0000a1]">
                                {errors.completionStatus.message}
                                </p>
                            )}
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
                <Button onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                    Save
                </Button>
                </DialogActions>

                { loading && <ScaleLoadingSpinner loading={loading} /> }

            </Dialog>
            <AlertHandler openAlert={openAlert} setOpenAlert={setOpenAlert} severity={severity} message={message} />
        </div>
    )
}

AddOrderForm.propTypes = {
    isAddOpen: PropTypes.bool.isRequired,
    setIsAddOpen: PropTypes.func.isRequired,
    refetch: PropTypes.func.isRequired
}

export default AddOrderForm;