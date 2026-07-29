import  { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, IconButton, InputAdornment, TextField } from "@mui/material";
import { IoIosEyeOff, IoIosEye } from "react-icons/io";
import { useMutation } from "@apollo/client";
import { UPDATE_USER_PROFILE_MUTATION } from "../../../mutations/userMutations";
import { HashLoadingSpinner} from "../UI/LoadingSpinner";
import AppContext from "../../../contexts/AppContext";
import AlertHandler from "../../AlertHandler";
import ImageUpload from "./ImageUpload";



function EditProfileForm() {
    const { user, refetch } = useContext(AppContext)
    const [ showPasswd, setShowPasswd ] = useState(false)
    const [ selectedImage, setSelectedImage ] = useState(null);
    const [ preview, setPreview ] = useState(user?.profile_url);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const [ updateUserProfile, { loading }] = useMutation(UPDATE_USER_PROFILE_MUTATION);
    const { 
        handleSubmit,
        register,
        formState: { errors },
        reset
     } = useForm({ defaultValues: {...user}});

    
    useEffect(() => {
        reset(user)
    }, [reset, user])

    const onSubmit = async (data) => {
        try {

            // console.log("DATA ON UPDATE USER PROFILE:::", data)

            if (data.password !== data.cpassword) {
                setMessage('Passwords Do Not Match')
                setOpenAlert(true);
                setSeverity('error')
                return;
            }
            console.log("PROFILE URL::::", data.profile_url)
            const response = await updateUserProfile({ variables: {
                Fname: data.Fname,
                Sname: data.Sname,
                email: data.email,
                phone: data.phone,
                profile_url : data.profile_url
                
            }})
                
            const { status, message } = response.data.updateUserProfile;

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
                setSelectedImage={setSelectedImage}
                selectedImage={selectedImage}
                setPreview={setPreview}
                preview={preview}
             />
            <form className="space-y-4 " onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className="space-y-1  ">
                        <TextField
                            label="First Name"
                            fullWidth
                            required
                            margin="dense"
                            {...register("Fname", { required: "First name is required." })}
                        />
                        {errors.Fname && <p className="text-sm text-[#ff0000a1]">{errors.Fname.message}</p>}
                    </div>
                    <div className=" space-y-1 ">
                        <TextField
                            label="Last Name"
                            fullWidth
                            required
                            margin="dense"
                            {...register('Sname', {
                            required: 'Last name is required',
                            })}
                        />
                        {errors.Sname && <p className="text-sm text-[#ff0000a1]">{errors.Sname.message}</p>}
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
                            label="Phone"
                            fullWidth
                            required
                            margin="dense"
                            {...register('phone', {
                            required: 'phone is required',
                            })}
                        />
                        {errors.phone && <p className="text-sm text-[#ff0000a1]">{errors.phone.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className="space-y-2">
                        <TextField 
                            variant="outlined"
                            label="Password"
                            fullWidth
                            type={showPasswd ? "text" : 'password'}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={()=> setShowPasswd(!showPasswd)} edge="end">
                                            { showPasswd ? <IoIosEyeOff /> : <IoIosEye />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            {...register('password')}
                        />
                        {errors.password && <p className="text-sm text-[#ff0000a1]">Password is required.</p>}
                    </div>
                    <div className="space-y-2">
                        <TextField 
                            variant="outlined"
                            label="Confirm Password"
                            fullWidth
                            type={showPasswd ? "text" : 'password'}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={()=> setShowPasswd(!showPasswd)} edge="end">
                                            { showPasswd ? <IoIosEyeOff /> : <IoIosEye />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            {...register('cpassword')}
                        />
                        {errors.password && <p className="text-sm text-[#ff0000a1]">Password is required.</p>}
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

export default EditProfileForm;
