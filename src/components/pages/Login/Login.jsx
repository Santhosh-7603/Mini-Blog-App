import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoPersonCircle, IoLockClosed } from "react-icons/io5";
import '../Form.css'

function Login(props) {

    const {handleChange, details, submissionValidation, error} = props

  return (
    <div className='main  px-32 h-screen flex  justify-between items-center'>
      <div className="left order-0 flex flex-col items-center justify-center p-16 leading-16 text-5xl"><h1>Welcome Back Bro... !</h1></div>
        <div className="card flex flex-col gap-2  p-10 rounded-2xl w-[40%] border-sky-100 shadow-2xl">
          <h1 className="text-center text-5xl pb-11 font-bold ">Login</h1>
          <div className="row1 ">    
              <div className="inner1 flex gap-3 items-center">
              <IoPersonCircle size={32} />          
              <input className="input"
              onChange={handleChange}
              value={details.userName}
              type="text" required name="userName" placeholder="User Name"/>
              </div>
              <span className={`text-sm text-[red] w-full pl-10  ${error.userName ? "visible ":"invisible"}`}>{error.userName}</span>
          </div>
          <div className="row2 ">
              <div className="innerRow4 flex gap-3 items-center ">
              <IoLockClosed size={32} /> 
              <input className='input'
              onChange={handleChange}
              value={details.password}
              type="text" required name="password" placeholder="Password"/>
              </div>
              <span className={`text-sm text-[red] w-full pl-10 ${error.password ? "visible ":"invisible"}`}>{error.password}</span>
          </div>
          <div className="row3 flex justify-end">
            <a href="#" className=" text-blue-500">Forgot Password ?</a>
          </div>
          <div className="row4Button flex gap-16 justify-around">
            <button 
            className='btn bg-gradient-to-r from-blue-600 via-blue-300 to-blue-200 shadow-xl'
            onClick={submissionValidation}
            >Login</button> 
          </div>
          <div className="row7 flex justify-start mt-4">
                    <p className="text-[16px] font-medium ">Already have an Account ? <span className="underline underline-offset-4"
                    
                     >Register</span></p>
                </div>
                <div className="row8 flex justify-center gap-20 mt-8">

                    <button className="btns bg-white font-semibold"><FcGoogle size={28}/> Google</button>
                    <button className="btns bg-slate-900 text-amber-50" ><FaGithub size={28}/> GitHub</button>
                </div>
        </div>
    </div>
  )
}

export default Login