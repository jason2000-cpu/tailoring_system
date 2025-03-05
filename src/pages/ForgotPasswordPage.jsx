import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from '@apollo/client';
import { Link } from "react-router";
import { FORGOT_PASSWORD_REQUEST_MUTAION } from "../mutations/userMutations";

function FogortPasswordPage() {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();
    const [ passwordResetRequest ] = useMutation(FORGOT_PASSWORD_REQUEST_MUTAION);
  
    const onSubmit = async (data) => {
      try {
        // console.log(data)
        setError('')
        setMessage('')
        const response = await passwordResetRequest({ variables: {
            email: data.email
        }})
        const { status, message } = response.data.passwordResetRequest;
        console.log(status, message)
        if(status === 'Success') setMessage(message)
        if(status === 'Error') setError(message)
      } catch(error) {
        console.log(error)
      }
    }
    
  
    return (
        <div className="flex space-y-4 justify-center pt-24 md:pt-0  md:items-center min-h-screen">
            <div className="w-full max-w-md ">
                <div className="flex justify-center my-3">
                    <span className="text-4xl font-bold  py-4">Reset Password</span>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className=" h-62 p-8">
                    <div className=" space-y-1 ">
                        <label htmlFor="email" className="font-semibold">Email</label>
                        <input
                            className="bg-[#F7FAFC] w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-light-green transition-all duration-200"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: 'Please enter a valid email',
                                },
                            })}
                        />
                        {errors.email && <p className="text-[#ff0000a1]">{errors.email.message}</p>}
                    </div>

                    <button className=" w-full border my-4 py-3 rounded-xl bg-light-green text-lg text-custom-white font-semibold" type="submit">Send Reset Link</button>
                    <div>
                        {message && (
                        <p className="mt-6 text-center text-sm text-[green]">{message}</p>
                        )}

                        {error && (
                        <p className="mt-6 text-center text-sm text-[#ff0000a1]">{error}</p>
                        )}
                    </div>
                </form>

                <div className="flex justify-center space-x-1">
                  <span>Remembered Your Password? </span>
                  <span className="text-light-green">
                    <Link to={"/"}>Click here to Login</Link>
                  </span>
                </div>
            </div>
        </div>
    )
}


export default FogortPasswordPage;