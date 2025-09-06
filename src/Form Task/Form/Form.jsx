import React, { useState } from 'react'

function Form() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password:"",
        confirmPassword: "",
        gender:"",
        country:"",
        skills:[],
        profilePic:"",
        phones:[""]
    })

    function handleChange(e){
        const {name, value} = e.target;
        setFormData((prev)=>({...prev,[name]:value}))

    }

    function handleCheckBox(e){
        const {value, checked} = e.target;

        setFormData((prev)=>{
            if(checked){
                    return {...prev,skills:[...prev.skills,value]}
            }
            else{
                return {...prev,skills:prev.skills.filter((skill)=>skill !== value)}
            }
        }
        )
    }


    function

  return (
    <div className='Main flex flex-col'>
        <div className="form">
            <input type="text" name='name' value={formData.name} onChange={handleChange()} />
            <input type="email" name='email' value={formData.name} onChange={handleChange()} />
            <input type="password" name='password' value={formData.name} onChange={handleChange()} />
            <input type="password" name='confirmPassword' value={formData.name} onChange={handleChange()} />
            <input type="radio" name='gender' value="male" onChange={handleChange()} />
            <input type="radio" name='gender' value="female" onChange={handleChange()} />
            <select name="country" id="" onChange={handleChange()}>
                <option value="india">India</option>
                <option value="korea">Korea</option>
                <option value="japan">Japan</option>
            </select>
            <input type="checkbox" name='skills'value="html" />
            <input type="checkbox" name='skills'value="css" />
            <input type="checkbox" name='skills'value="js" />
            <input type="checkbox" name='skills'value="react" />
            <input type="file"  name='profilePic'/>
            <input type="number" />
        </div>
    </div>
  )
}

export default Form