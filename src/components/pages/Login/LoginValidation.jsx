import Login from './Login'
import { useState } from 'react'

function LoginValidation() {
    const [error,setError] = useState({
      userName : "",
      password : ""
    })
  
    const dbDAta = {
      userName : "blu33",
      password : "Santhosh@2003"
    }
  
    const [details,setDetails] = useState({
      userName : "",
      password : ""
    })

    function handleChange(e){
      const {name, value} = e.target
      setDetails((prev)=>({...prev,[name]:value}))
    }

    function isValidCredential(key){
        if (details[key] !== dbDAta[key]) return key == "userName" ? "Invalid Username" : "Incorrect Password";
        return ""
      }
    

    function submissionValidation(){
      const newErrors = {}

      Object.keys(details).forEach((key)=>{
        if(!details[key].trim()) {
          newErrors[key] = `${key.toLocaleLowerCase()} is required`;
        }
        else{
          newErrors[key] =  isValidCredential(key)
        }})
      
      setError(newErrors)

      let hasError = Object.values(newErrors).some((val)=>val.trim() !== "")
      if (hasError) return console.log("oops !")
      return alert("Login Successfull ")
    }

  return (
    <div>
      <Login
      handleChange={handleChange}
      details={details}
      error={error}
      submissionValidation={submissionValidation}
      />
    </div>
  )
}

export default LoginValidation