import { IoPersonCircle, IoMail, IoCall, IoLockClosed } from "react-icons/io5";
import './Form.css';


function Register({error, setError, formDetails, handleChange, handleSubmit, setIsTermAccepted, setIsLoginClicked}){

    function handleBlur(e){
        const {name, value} = e.target
        if (value.trim() === ""){
            const Label = name.charAt(0).toUpperCase() + name.slice(1);
             setError((prev)=>({...prev,[name]:`${Label} is required`}))
        }
      }

    return (
        <>
        <div className="mainRegister px-32 h-screen flex  justify-between items-center">
            <div className="registerLeftContent order-0 flex flex-col items-center justify-center p-16 leading-16 text-5xl"><IoPersonCircle/><span>Welcome</span><span>To</span> <span>BlueCode</span></div>
            <div className=" registerDivCard flex flex-col gap-2  p-10 rounded-2xl w-[40%] border-sky-100 shadow-2xl">
          <h1 className="text-center text-5xl pb-11 font-bold ">Register</h1>
                
                <div className="row1 ">    
                    <div className="inner1 flex gap-3 items-center">
                    <IoPersonCircle size={32} />                                         
                    <input className="input"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={formDetails.userName}
                    type="text" required name="userName" placeholder="User Name"/>
                    </div>
                    <span className={`text-sm text-[red] w-full pl-10  ${error.userName ? "visible ":"invisible"}`}>{error.userName}</span>
                </div>
                <div className="row2 ">
                    <div className="inner2 flex gap-3 items-center">
                     <IoCall size={32} /> 
                    <input  className='input' 
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={formDetails.phone}
                    type="text" required name="phone" placeholder="Phone"/>
                    </div>
                    <span className={`text-sm text-[red] w-full  pl-10 ${error.phone ? "visible ":"invisible"}`}>{error.phone}</span>

                </div>
                <div className="row3 ">
                    <div className="inner3 flex gap-3 items-center">
                    <IoMail size={32} /> 
                    <input  className='input'
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={formDetails.email}
                    type="text" required name="email" placeholder="Email"/>
                    </div>
                    <span className={`text-sm text-[red] w-full  pl-10 ${error.email ? "visible ":"invisible"}`}>{error.email}</span>

                </div>
                <div className="row4  mb-5">
                    <div className="innerRow4 flex gap-3 items-center ">
                    <IoLockClosed size={32} /> 
                    <input className='input'
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={formDetails.password}
                    type="text" required name="password" placeholder="Password"/>
                    </div>
                    <span className={`text-sm text-[red] w-full pl-10 ${error.password ? "visible ":"invisible"}`}>{error.password}</span>
                </div>
                <div className="row5 ">
                    <label htmlFor="terms" className="cursor-pointer font-medium flex gap-2 items-center pl-2 text-md">
                    <input className="size-4 cursor-pointer" 
                    onChange={()=>setIsTermAccepted(prev=>!prev)}
                    type="checkbox" id="terms" name="terms"  />I Agree to the <a href="#" className=" text-blue-600">Terms & Conditions</a>
                    </label>
                </div>
                <div className="row6Button flex gap-16 justify-around mt-5">
                    <button className='btn bg-gradient-to-r from-blue-600 via-blue-300 to-blue-200 shadow-xl' onClick={handleSubmit} >Register</button> 
                    <button className='btn bg-slate-200 text-slate-700 shadow-xl' onClick={()=>setIsLoginClicked((prev)=>!prev)} >Login</button> 
                </div>
                {/* <div className="row7 flex justify-end mt-3"> */}
                    {/* <p className="text-[16px] font-medium ">Already have an Account ? <span className="underline underline-offset-4" */}
                    {/* onClick={()=>setIsLoginClicked((prev)=>!prev)} */}
                     {/* >Login</span></p> */}
                    {/* <a href="#" className="text-[16px] underline underline-offset-4 font-medium">Forgot Password</a> */}
                {/* </div> */}
                {/* <div className="row8 flex justify-center gap-20 mt-8">

                    <button className="btns bg-white font-semibold"><FcGoogle size={28}/> Google</button>
                    <button className="btns bg-slate-900 text-amber-50" ><FaGithub size={28}/> GitHub</button>
                </div> */}
                <div className="row9Icons">
                        <ul>
                            <li></li>
                            <li></li>
                            <li></li>
                            <li></li>
                        </ul>
                </div>
            </div>
        </div>
        </>
    )
}

export default Register