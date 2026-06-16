import {  useState, } from "react";
import { useNavigate, Link } from "react-router";
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { useForm } from "react-hook-form";
import { useMutation } from '@apollo/client';
// import AuthAccounts from "./UI/SocialLogin";
import { LOGIN_MUTATION } from "../../mutations/authMutations";
import AlertHandler from "../AlertHandler";


function LoginForm() {
  const [ showPasswd, setShowPasswd ] = useState(false);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setSeverity ] = useState('')
  const [ userLogin, { loading } ] = useMutation(LOGIN_MUTATION)
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await userLogin({ variables: {
        email: data.email,
        password: data.password
      }})
      const { status, message, role } = response.data.userLogin;
      console.log(response.data.userLogin)

      if (status === 'Success')  {
        console.log("REDIRECTING TO::", role)
        reset();
        role === 'USER' ? navigate("/dashboard") : navigate("/admin")
        setMessage(message)
        setOpenAlert(true);
        setSeverity('success')
      } else {
        setMessage(message)
        setOpenAlert(true);
        setSeverity('error')
      }
    } catch(error) {
      console.log(error)
      setMessage(error.message)
      setOpenAlert(true);
      setSeverity('error')
    } 
  }
  

  return (
    <div className="px-6 pt-6 space-y-4 md:px-24 md:pt-10">
        <div className="font-bold text-3xl py-1">Login</div>
        <form className="space-y-4 " onSubmit={handleSubmit(onSubmit)}>
          <div className=" space-y-2 ">
            <label htmlFor="email" className="font-semibold">Email</label>
              <input
                className="bg-[#F7FAFC] w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-blue-600 transition-all duration-200"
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
          <div className="space-y-2">
            <label htmlFor="password" className="font-semibold">Password</label>
              <div className="bg-[#F7FAFC] flex items-center px-3 py-2  border border-[#CBD5E0] rounded-lg">
                <input
                  type={`${ showPasswd ? "text" : "password"}`}
                  className="bg-[#F7FAFC] w-full  outline-none focus:border-blue-600 transition-all duration-200" 
                  {...register('password', { required: true })} 

                  />
                  {
                    showPasswd ? 
                          <IoIosEyeOff color="#1C4532" onClick={()=> setShowPasswd(false)} size={25} /> : 
                          <IoIosEye color="#1C4532"  size={25} onClick={()=> setShowPasswd(true)}/>
                  }
              </div>
                {errors.password && <p className="text-[#ff0000a1]">Password is required.</p>}
          </div>
          
          <button className=" w-full border py-1 rounded-xl bg-light-green text-custom-white font-semibold" type="submit">
            { loading ? "Signing In...": "Sign In"}
          </button>
        </form>

        <div className="flex justify-between py-2">
          <div>
            <input type="checkbox" />
            <span> Remember me</span>
          </div>
          <Link to={"/forgot-password"} className="text-light-green font-semibold underline">Forgot Password?</Link>
        </div>
        
        {/* <div className="space-y-6">
          <div className="flex justify-center  items-center space-x-1 md:space-x-2">
            <hr className="w-32 md:w-44 h-[0.5px]  bg-custom-gray"/>
            <div><span>Or</span></div>
            <hr className="w-32 md:w-44  h-[0.5px]  bg-custom-gray"/>
          </div>
          <AuthAccounts />
        </div> */}
            <AlertHandler openAlert={openAlert} setOpenAlert={setOpenAlert} severity={severity} message={message} />
    </div>
  );
}

export default LoginForm