import PropTypes from "prop-types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { 
    Dialog, TextField, 
    Button, DialogTitle, 
    DialogContent, DialogActions,
    Select, MenuItem 
} from '@mui/material';
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { ADMIN_UPDATE_USER_MUTATION } from "../../mutations/user";
import BusinessForm from "./BusinessForm";
import { ScaleLoadingSpinner } from "../user/UI/LoadingSpinner";
import AlertHandler from "../AlertHandler";


function EditUserForm({ setIsEditOpen, refetch, editRow, isEditOpen}) {
    const [ openBusiness, setOpenBusiness ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('');
    const [ updateUser, { loading }] = useMutation(ADMIN_UPDATE_USER_MUTATION); 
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
        console.log("DATA ON SUBMIT", data)
        try {
            const response = await updateUser({ variables: {
                input: {
                    userId: Number(data.id),
                    Fname: data.Fname,
                    Sname: data.Sname,
                    email: data.email, 
                    phone: data.phone,
                    role: data.role,
                    business: {
                        businessId: Number(data.business.id),
                        name: data.business.name,
                        email: data.business.email,
                        phone: data.business.phone,
                        address: data.business.address
                    }
                }
            }})
            console.log(response)
            const { status, message }  = response.data.updateUser;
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
                <DialogTitle>Creat New User</DialogTitle>
                <DialogContent>
                    <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <TextField
                                label="First Name"
                                fullWidth
                                required
                                margin="dense"
                                {...register('Fname', { required: 'First name is required.'})}
                            />
                            {errors.Fname && <p className="text-[12px] text-[#ff0000a1]">{errors.Fname.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Second Name"
                                fullWidth
                                required
                                margin="dense"
                                {...register('Sname', { required: 'Last name is required.'})}
                            />
                            {errors.Sname && <p className="text-[12px] text-[#ff0000a1]">{errors.Sname.message}</p>}
                        </div>
                    </div>
                    <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <TextField
                                label="Email"
                                type="email"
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
                                {...register('phone', { required: 'Phone number is required.'})}
                            />
                            {errors.phone && <p className="text-[12px] text-[#ff0000a1]">{errors.phone.message}</p>}

                        </div>
                    </div>
                    <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                        <div>
                            <Select
                                name="role"
                                label="Role"
                                className="w-full"
                                {...register('role', { required: 'Role is required'})}
                            >
                                <MenuItem value={'ADMIN'}>Admin</MenuItem>
                                <MenuItem value={'USER'}>User</MenuItem>
                            </Select>
                            {errors.role && <p className="text-[12px] text-[#ff0000a1]">{errors.role.message}</p>}
                        </div>
                        <div>
                            <TextField
                                label="Password"
                                fullWidth
                                required
                                margin="dense"
                                {...register('password', { required: 'Password number is required.'})}
                            />
                            {errors.password && <p className="text-[12px] text-[#ff0000a1]">{errors.password.message}</p>}

                        </div>
                    </div>
                    <Button onClick={() => setOpenBusiness(!openBusiness)}>
                        {
                            openBusiness ? 'Remove Business' : 'Add Business'
                        }
                    </Button>
                    {
                        openBusiness && <BusinessForm register={register} errors={errors} />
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

            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message}
            />
        </div>
    )
}

EditUserForm.propTypes = {
    isEditOpen: PropTypes.bool.isRequired,
    setIsEditOpen: PropTypes.func.isRequired,
    editRow: PropTypes.object.isRequired,
    refetch: PropTypes.func.isRequired
}

export default EditUserForm;
