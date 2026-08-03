import { useContext } from "react";
import { useForm } from "react-hook-form";
// import { useMutation } from '@apollo/client';
import AppContext from "../contexts/app/AppContext";
import { Link } from "react-router";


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
        <div className="flex space-y-4 justify-center  items-center min-h-screen">
            <div className="w-full max-w-md ">
                <div className="flex justify-center text-center md:my-3">
                    <span className="text-4xl font-bold  py-4">Change Your Password</span>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className=" h-62 p-8 space-y-4">
                    <div className=" space-y-1 ">
                        <label htmlFor="password" className="font-semibold">Password</label>
                        <input
                            className="bg-[#F7FAFC] w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-light-green transition-all duration-200"
                            {...register('password', { required: 'Password is required' })}
                        />
                        {errors.password && <p className="text-[#ff0000a1]">{errors.password.message}</p>}
                    </div>
                    <div className=" space-y-1 ">
                        <label htmlFor="cpassword" className="font-semibold">Confirm Password</label>
                        <input
                            className="bg-[#F7FAFC] w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-light-green transition-all duration-200"
                            {...register('cpassword', { required: 'Password is required' })}
                        />
                        {errors.cpassword && <p className="text-[#ff0000a1]">{errors.cpassword.message}</p>}
                    </div>

                    <button className=" w-full border my-4 py-3 rounded-xl bg-light-green text-lg text-custom-white font-semibold" type="submit">Reset Password</button>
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


export default ResetPasswordPage;
