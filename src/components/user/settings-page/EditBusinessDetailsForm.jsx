import { useContext, useEffect, useState } from "react";
import { TextField, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { HashLoadingSpinner } from "../UI/LoadingSpinner";
import AppContext from "../../../contexts/AppContext";
import PropTypes from "prop-types";
import { useMutation } from "@apollo/client";
import { UPDATE_BUSINESS_DETAILS } from "../../../mutations/businessMutations";
import AlertHandler from "../../AlertHandler";
import ImageUpload from "./ImageUpload";


function EditBusinessDetailsForm({ business}){
    const { refetch } = useContext(AppContext);
    const [ selectedImage, setSelectedImage ] = useState(null);
    const [ preview, setPreview ] = useState(business?.logo);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const [ updateBusinessDetails, { loading }] = useMutation(UPDATE_BUSINESS_DETAILS)
    const { 
        handleSubmit,
        register,
        formState: { errors },
        reset
     } = useForm({ defaultValues: {...business}});

    
    useEffect(() => {
        reset(business)
    }, [reset, business])

    const onSubmit = async (data) => {
        try {

            const response = await updateBusinessDetails({ 
                variables: {...data, businessId: Number(business.id)}
            })
            const { status, message } = response.data.updateBusinessDetails;

            if(status === 'Success') {
                await refetch();
                setMessage(message)
                setSeverity("success");
                setOpenAlert(true)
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
            <ImageUpload 
                selectedImage={selectedImage}
                setSelectedImage={setSelectedImage}
                setPreview={setPreview}
                preview={preview}
            />
            <form className="space-y-4 " onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className="space-y-1  ">
                        <TextField
                            label="Business Name"
                            fullWidth
                            required
                            margin="dense"
                            {...register("name", { required: "Business name is required." })}
                        />
                        {errors.name && <p className="text-sm text-[#ff0000a1]">{errors.name.message}</p>}
                    </div>
                    <div className=" space-y-1 ">
                        <TextField
                            label="Phone"
                            fullWidth
                            required
                            margin="dense"
                            {...register('phone', {
                            required: 'Phone is required',
                            })}
                        />
                        {errors.phone && <p className="text-sm text-[#ff0000a1]">{errors.phone.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className=" space-y-2 ">
                        <TextField
                            label="Email"
                            fullWidth
                            required
                            margin="dense"
                            {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: 'Please enter a valid email',
                            },
                            })}
                        />
                        {errors.email && <p className="text-sm text-[#ff0000a1]">{errors.email.message}</p>}
                    </div>
                    <div className=" space-y-2 ">
                        <TextField
                            label="Currency"
                            fullWidth
                            required
                            margin="dense"
                            {...register('currency', {
                            required: 'currency is required',
                            })}
                        />
                        {errors.currency && <p className="text-sm text-[#ff0000a1]">{errors.currency.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className="space-y-2">
                        <TextField 
                            variant="outlined"
                            label="Address"
                            fullWidth
                            {...register('address')}
                        />
                        {errors.address && <p className="text-sm text-[#ff0000a1]">Address is required.</p>}
                    </div>
                </div>
            
                <div className="flex justify-end pt-8">
                    <Button variant="contained" color="primary" className=" border py-1 px-2 rounded bg-light-green text-custom-white font-semibold" type="submit">Save Changes</Button>
                </div>
            </form>
            <HashLoadingSpinner loading={loading} />
            <AlertHandler openAlert={openAlert} setOpenAlert={setOpenAlert} severity={severity} message={message} />
        </div>
    )
}

EditBusinessDetailsForm.propTypes = {
    business: PropTypes.object.isRequired
}

export default EditBusinessDetailsForm;
