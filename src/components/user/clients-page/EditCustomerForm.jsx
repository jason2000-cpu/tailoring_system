import { useEffect, useState } from 'react';
import { Dialog, TextField,DialogTitle, Button, DialogActions, DialogContent } from '@mui/material';
import PropTypes from 'prop-types';
import MeasurementsForm from './MeasurementsForm';
import { useMutation } from '@apollo/client';
import { UPDATE_CUSTOMER_MUTATION } from '../../../mutations/customersResolvers';
import { useForm } from 'react-hook-form';
import AlertHandler from '../../AlertHandler';
import { ScaleLoadingSpinner } from '../UI/LoadingSpinner';


function EditCustomerForm({ isEditOpen, setIsEditOpen, setEditRow, editRow, refetch }) {
    const [ openMeasuremnts, setOpenMeasuremnts ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setServerity ] = useState('')
    const [ updateClient, { loading } ] = useMutation(UPDATE_CUSTOMER_MUTATION)
    const { 
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({ defaultValues: {...editRow} })
    
    useEffect(()=> {
        reset(editRow)
    }, [editRow, reset])
    
    const onSubmit = async (data) => {
        try {
            const response = await updateClient({ variables: { input: {
                id: data.id,
                Fname: data.Fname,
                Sname: data.Sname,
                email: data.email,
                phone: data.phone,
                measurements: {
                    height: data.measurements.height,
                    shoulders: data.measurements.shoulders,
                    hand: data.measurements.hand,
                    chest: data.measurements.chest,
                    waist: data.measurements.waist,
                    hips: data.measurements.hips
                }
            }}})
            const { status, message } = response.data.updateClient;
            console.log(status, message);
            if (status === 'Success') {
                setMessage(message)
                setServerity("success");
                setOpenAlert(true);
                setIsEditOpen(false);
                setEditRow(null);
                await refetch()
            }

        } catch(error) {
            console.log(error.message)
            alert(error.message)
        }
    
      };

    return (
        <div>
            <Dialog open={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <DialogTitle>Edit User</DialogTitle>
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
                                type='tel'
                                fullWidth
                                required
                                margin="dense"
                                {...register('phone', { required: 'Customer phone number is required.'})}
                            />
                            {errors.phone && <p className="text-[12px] text-[#ff0000a1]">{errors.phone.message}</p>}

                        </div>
                    </div>
                    <Button onClick={() => setOpenMeasuremnts(!openMeasuremnts)}>
                        {
                            openMeasuremnts ? 'Remove Measurements' : 'Edit Measurements'
                        }
                    </Button>
                    {
                        openMeasuremnts && <MeasurementsForm register={register} errors={errors} />
                    }
                </DialogContent>
                <DialogActions>
                <Button onClick={() => setIsEditOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                    Save
                </Button>
                </DialogActions>

                {loading && <ScaleLoadingSpinner loading={loading} /> }

            </Dialog>
            <AlertHandler severity={severity} openAlert={openAlert} setOpenAlert={setOpenAlert} message={message} />
        </div>
    )
}

EditCustomerForm.propTypes = {
    isEditOpen: PropTypes.bool.isRequired,
    setIsEditOpen: PropTypes.func.isRequired,
    setEditRow: PropTypes.func.isRequired,
    refetch: PropTypes.func.isRequired,
    editRow: PropTypes.shape({
        Fname: PropTypes.string.isRequired,
        Sname: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired
    })
}

export default EditCustomerForm;