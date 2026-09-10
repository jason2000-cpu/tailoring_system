import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from '@apollo/client';
import { Link } from "react-router";
import { FORGOT_PASSWORD_REQUEST_MUTAION } from "../mutations/user";
import TextInput from "../components/UI/TextInput";

function FogortPasswordPage() {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();
    const [ passwordResetRequest, { loading } ] = useMutation(FORGOT_PASSWORD_REQUEST_MUTAION);

    const onSubmit = async (data) => {
      try {
        setError('')
        setMessage('')
        const response = await passwordResetRequest({ variables: {
            email: data.email
        }})
        const { status, message } = response.data.passwordResetRequest;
        if(status === 'Success') setMessage(message)
        if(status === 'Error') setError(message)
      } catch(error) {
        console.log(error)
        setError(error.message)
      }
    }


    return (
        <div className="flex space-y-4 justify-center pt-24 md:pt-0 md:items-center min-h-screen bg-custom-white">
            <div className="w-full max-w-md px-6">
                <div className="flex justify-center my-3">
                    <span className="font-heading text-3xl font-bold text-custom-black py-4">Reset Password</span>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 space-y-4">
                    <TextInput
                        label="Email"
                        error={errors.email?.message}
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: 'Please enter a valid email',
                            },
                        })}
                    />

                    <button className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors disabled:opacity-60" type="submit" disabled={loading}>
                        { loading ? "Sending..." : "Send Reset Link" }
                    </button>
                    <div>
                        {message && (
                        <p className="text-center text-sm text-success">{message}</p>
                        )}

                        {error && (
                        <p className="text-center text-sm text-danger">{error}</p>
                        )}
                    </div>
                </form>

                <div className="flex justify-center gap-1 mt-4 text-sm">
                  <span>Remembered Your Password?</span>
                  <Link to={"/"} className="text-green-700 font-semibold hover:underline">Click here to Login</Link>
                </div>
            </div>
        </div>
    )
}


export default FogortPasswordPage;
