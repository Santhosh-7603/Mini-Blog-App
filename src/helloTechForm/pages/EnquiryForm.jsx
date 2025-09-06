import DisplayEnquiryForm from "./DisplayEnquiryForm";
import { useState } from "react";

export default function EnquiryForm() {

  const [error, setError] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    city:"",
  });
  const [formDetails, setFormDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    city:"Select City",
    bio:"",
  });
  const [gender,setGender] = useState("Male")
  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "bio"){
      setFormDetails((prev)=>({...prev,[name]:value}))
    }
    else{
      const updatedFormDetails = { ...formDetails, [name]: value };
      const formValidationResult = formValidation(name, value);
      setError((prev) => ({ ...prev, [name]: formValidationResult }));
      setFormDetails(updatedFormDetails);
    }
  }
  function isValidCity(value){
    if(value === "Select City"){
      return "Please Select a City"
    }
    return ""
  }
  function isValidName(value) {
    if (/[^a-zA-Z\s]/.test(value)) return "Only Alphabets are allowed";
    if (value.length < 3) return "Atleast 3 Characters required";
    if (value.length > 25) return "Name is too Long";
    if (/^\s+$/.test(value)) return "Name cannot be only spaces";
    if (/\s{2,}/.test(value)) return "Name cannot contain multiple spaces";
    if (/^\s|\s$/.test(value)) return "Name cannot start or end with space";
    return "";
  }
  function isValidMail(value) {
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) return "Enter Valid Email";
    if (value.length < 8) return 
    return "";
  }
  function isValidPassword(value) {
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        value
      )
    )
      return "Weak Password";
    return "";
  }
  function isValidPhone(value) {
    if (/[^0-9]/.test(value)) return "Only Digits are Allowed";
    if (value.length > 0 && !/^[6-9]/.test(value))
      return "Phone number must start with 6-9";
    if (value.length > 10 || value.length < 10)
      return "Phone number must be 10 digits";
    if (/^([0-9])\1{9}$/.test(value))
      return "Phone number cannot have all digits same";
    return "";
  }
  function formValidation(name, value) {
    switch (name) {
      case "fullName":
        return isValidName(value);

      case "email":
        return isValidMail(value);

      case "password":
        return isValidPassword(value);

      case "phone":
        return isValidPhone(value);

      case "city":
        return isValidCity(value);

      default:
        return "";
    }
  }
  function submitValidation(formDetails) {
    let newErrors = {};
    Object.entries(formDetails).forEach(([key, value]) => {
      if (!value.trim()) {
        const fieldLabel = key.charAt(0).toUpperCase() + key.slice(1);
        newErrors[key] = `${fieldLabel} is required `;
      } 
      else {
        const fieldError = formValidation(key, value, formDetails);
        if (fieldError) {
          newErrors[key] = fieldError;
        }
      }
    });
    setError(newErrors);
    return newErrors;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = submitValidation(formDetails);
    let hasError = Object.values(newErrors).some((e) => e.trim().length > 0);
    if (!hasError) {
      console.log({...formDetails,gender})
      alert("Form Submitted Successfully, You May See the Data in Console..");
      setFormDetails({ userName: "", email: "", phone: "", password: ""});
    } else {
      console.log("Oops..! Invalid Inputs");
    }
  }
  return (
    <>
      <DisplayEnquiryForm
        error={error}
        setError={setError}
        formDetails={formDetails}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        setGender={setGender}
      />
    </>
  );
}
