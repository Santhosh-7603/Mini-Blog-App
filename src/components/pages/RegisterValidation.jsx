import { useState } from "react";
import Register from "./Register"
import LoginValidation from "./Login/LoginValidation"

function RegisterValidation() {
    const [error, setError] = useState({
        userName: "",
        email: "",
        phone: "",
        password: "",
      });

      const [formDetails, setFormDetails] = useState({
        userName: "",
        email: "",
        phone: "",
        password: "",
      });

      const [isTermAccepted, setIsTermAccepted] = useState(false)
      const [isLoginClicked, setIsLoginClicked] = useState(true)

      

      function handleChange(e) {
        const { name, value } = e.target;
        const updatedFormDetails = { ...formDetails, [name]: value };
        const formValidationResult = formValidation(name, value);
        setError((prev) => ({ ...prev, [name]: formValidationResult }));
        setFormDetails(updatedFormDetails);
    }

    function formValidation(name, value) {
        switch (name) {
        case "userName":
            return isValidName(value);

        case "email":
            return isValidMail(value);

        case "password":
            return isValidPassword(value);

        case "phone":
            return isValidPhone(value);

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
        console.log({...formDetails,isTermAccepted})
        alert("Form Submitted Successfully, You May See the Data in Console..");
        setFormDetails({ userName: "", email: "", phone: "", password: ""});
        } else {
        console.log("Oops..! Invalid Inputs");
        }
    }

    function isValidName(value) {
        if (value.trim() === "") return "Username is required !";
        if (!/^[a-zA-Z0-9._]+$/.test(value)) return "Only letters, numbers, '_' and '.' allowed.";
        if (!/^.{3,30}$/.test(value)) return "Must be 3–30 characters long.";
        if (!/[a-zA-Z]/.test(value)) return "Must contain at least one letter.";
        if (/^\.|\.$/.test(value)) return "Cannot start or end with '.'";
        if (/\.\./.test(value)) return "No consecutive '.' allowed.";
        return "";     
    }
    function isValidMail(value) {
        if (value.trim() === "") return "Email is required !"
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) return "Enter Valid Email";
        return "";
    }
    function isValidPassword(value) {
        if (value.trim() === "") return "Password is required !"
        if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
            value
        )
        )
        return "Weak Password";
        return "";
    }
    function isValidPhone(value) {
        if (value.trim() === "") return "Phone  is required !"
        if (/[^0-9]/.test(value)) return "Only Digits are Allowed";
        if (value.length > 0 && !/^[6-9]/.test(value))
        return "Phone number must start with 6-9";
        if (value.length > 10 || value.length < 10)
        return "Phone number must be 10 digits";
        if (/^([0-9])\1{9}$/.test(value))
        return "Phone number cannot have all digits same";
        return "";
    }

  return (
    <div>
            {(isLoginClicked)?
            <Register
            isLoginClicked={isLoginClicked}
            error={error}
            setError={setError}
            formDetails={formDetails}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isTermAccepted={isTermAccepted}
            setIsTermAccepted={setIsTermAccepted}
            setIsLoginClicked={setIsLoginClicked}
            />:
            <LoginValidation/>
}
    </div>
  )
}

export default RegisterValidation