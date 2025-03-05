import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions 
} from '@mui/material';
import { useState } from "react";
import MeasurementsForm from "./MeasurementsForm";
import { useMutation } from "@apollo/client";
import { ADD_CUSTOMER_MUTATION } from "../../../mutations/customersResolvers";
import AlertHandler from "../../AlertHandler";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";


function AddCustomerForm({isAddOpen, setIsAddOpen,refetch }) {
    const [ openMeasuremnts, setOpenMeasuremnts ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const [ addClient, { loading }] = useMutation(ADD_CUSTOMER_MUTATION);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const onSubmit = async (data) => {
        console.log(data)
        try {
            const response = await addClient({ variables: {input: {...data}}})
            console.log(response)
            const { status, message }  = response.data.addClient;
            if (status === "Success") {
                reset();
                setMessage(message)
                setOpenAlert(true);
                setSeverity('success')
                await refetch();
                setIsAddOpen(false)
            } else {
                setMessage(message)
                setOpenAlert(true);
                setSeverity('error')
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
                <DialogTitle>Add Customer</DialogTitle>
                <DialogContent>
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <div className="w-full">
                            <TextField
                                label="First Name"
                                fullWidth
                                required
                                margin="dense"
                                {...register('Fname', { required: 'First Name is required.'})}
                            />
                            {errors.Fname && <p className="text-[12px] text-[#ff0000a1]">{errors.Fname.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Last Name"
                                fullWidth
                                required
                                margin="dense"
                                {...register('Sname', { required: 'Last Name is required.'})}
                            />
                            {errors.Sname && <p className="text-[12px] text-[#ff0000a1]">{errors.Sname.message}</p>}
                        </div>
                    </div>
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <TextField
                                label="Email (optional)"
                                fullWidth
                                margin="dense"
                                {...register('email', {
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                    message: 'Please enter a valid email',
                                },
                                })}
                            />
                            {errors.email && <p className="text-[12px] text-[#ff0000a1]">{errors.email.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Phone"
                                fullWidth
                                required
                                margin="dense"
                                {...register('phone', { 
                                    required: 'Customer phone number is required.',
                                    pattern: {
                                        value: /^[0-9]{10,15}$/,
                                        message: 'Please enter a valid phone number (10-15 digits)'
                                    }
                                    }
                                )}
                            />
                            {errors.phone && <p className="text-[12px] text-[#ff0000a1]">{errors.phone.message}</p>}

                        </div>
                    </div>
                    <Button onClick={() => setOpenMeasuremnts(!openMeasuremnts)}>
                        {
                            openMeasuremnts ? 'Remove Measurements' : 'Add Measurements'
                        }
                    </Button>
                    {
                        openMeasuremnts && <MeasurementsForm register={register} errors={errors} />
                    }
                </DialogContent>
                <DialogActions>
                <Button onClick={() => setIsAddOpen(false)}>Cancel</Button>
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


AddCustomerForm.propTypes = {
    isAddOpen: PropTypes.bool.isRequired,
    setIsAddOpen: PropTypes.func.isRequired,
    refetch: PropTypes.func.isRequired
}

export default AddCustomerForm;