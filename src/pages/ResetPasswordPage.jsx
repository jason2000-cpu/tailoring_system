import { useContext } from "react";
import { useForm } from "react-hook-form";
import AppContext from "../contexts/app/AppContext";
import { Link } from "react-router";
import TextInput from "../components/UI/TextInput";


function ResetPasswordPage() {
    const { setIsLoading } = useContext(AppContext);
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
      try {
        setIsLoading(true)
        console.log(data)
      } catch(error) {
        console.log(error)
      } finally{
        setIsLoading(false)
      }
    }


    return (
        <div className="flex space-y-4 justify-center items-center min-h-screen bg-custom-white">
            <div className="w-full max-w-md px-6">
                <div className="flex justify-center text-center md:my-3">
                    <span className="font-heading text-3xl font-bold text-custom-black py-4">Change Your Password</span>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 space-y-4">
                    <TextInput
                        type="password"
                        label="Password"
                        error={errors.password?.message}
                        {...register('password', { required: 'Password is required' })}
                    />
                    <TextInput
                        type="password"
                        label="Confirm Password"
                        error={errors.cpassword?.message}
                        {...register('cpassword', { required: 'Password is required' })}
                    />

                    <button className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors" type="submit">
                        Reset Password
                    </button>
                </form>
                <div className="flex justify-center gap-1 mt-4 text-sm">
                  <span>Remembered Your Password?</span>
                  <Link to={"/"} className="text-green-700 font-semibold hover:underline">Click here to Login</Link>
                </div>
            </div>
        </div>
    )
}


export default ResetPasswordPage;
