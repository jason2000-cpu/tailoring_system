import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { useForm } from "react-hook-form";
import { useMutation } from '@apollo/client';
import { LOGIN_MUTATION } from "../../mutations/auth";
import { useAlert } from "../../hooks/useAlert";
import TextInput from "../UI/TextInput";


function LoginForm() {
  const [ showPasswd, setShowPasswd ] = useState(false);
  const [ userLogin, { loading } ] = useMutation(LOGIN_MUTATION)
  const navigate = useNavigate();
  const { notify } = useAlert();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await userLogin({ variables: {
        input: {
          email: data.email,
          password: data.password
        }
      }})
      const { success, message, role } = response.data.userLogin;

      if (success)  {
        reset();
        role === 'USER' ? navigate("/dashboard") : navigate("/admin")
        notify(message, 'success');
      } else {
        notify(message, 'error');
      }
    } catch(error) {
      console.log(error)
      notify(error.message, 'error');
    }
  }


  return (
    <div className="px-6 pt-6 space-y-6 md:px-24 md:pt-10">
        <div className="font-heading font-bold text-3xl text-custom-black">Login</div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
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
          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-semibold text-custom-black">Password</label>
              <div className={`bg-gray-50 flex items-center px-3 py-2 border rounded-lg focus-within:ring-1 focus-within:ring-green-600 ${errors.password ? "border-danger" : "border-gray-300 focus-within:border-green-600"}`}>
                <input
                  type={`${ showPasswd ? "text" : "password"}`}
                  className="bg-transparent w-full outline-none"
                  {...register('password', { required: true })}

                  />
                  {
                    showPasswd ?
                          <IoIosEyeOff className="text-custom-gray shrink-0" onClick={()=> setShowPasswd(false)} size={22} /> :
                          <IoIosEye className="text-custom-gray shrink-0" size={22} onClick={()=> setShowPasswd(true)}/>
                  }
              </div>
                {errors.password && <p className="text-sm text-danger">Password is required.</p>}
          </div>

          <button className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors disabled:opacity-60" type="submit" disabled={loading}>
            { loading ? "Signing In...": "Sign In"}
          </button>
        </form>

        <div className="flex justify-between items-center py-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-green-600" />
            <span>Remember me</span>
          </label>
          <Link to={"/forgot-password"} className="text-green-700 font-semibold hover:underline">Forgot Password?</Link>
        </div>
    </div>
  );
}

export default LoginForm
