import ShowForm from "./ShowForm";
import { useState } from "react";

function Form() {
  const [error, setError] = useState({
    username: "",
    email: "",
    pw: "",
    cpw: "",
  });

  const [formDetails, setFormDetails] = useState({
    username: "",
    email: "",
    pw: "",
    cpw: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    const updatedFormDetails = { ...formDetails, [name]: value };
    setFormDetails(updatedFormDetails);
    const updatedErrorValue = formValidation(name, value, updatedFormDetails)
    setError((prev) => ({...prev,[name]: updatedErrorValue}))
  }

  function formValidation(name, value, formDetails) {
    if (name === "username") {
      if (/[^a-zA-Z\s]/.test(value)) {
        return "Only Alphabets are allowed";
      }
      if (value.length < 3) {
        return "Atleast 3 Letters";
      }
      return "";
    } else if (name == "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Plz Enter Valid Email";
      }
      return "";
    } else if (name == "pw") {
      if (value.length <= 8) {
        return "Too Short";
      } else if (value.length > 20) {
        return "Too Large";
      }
      return "";
    } else if (name == "cpw") {
      if (value != formDetails.pw) {
        return "Password didn't Match";
      }
      return "";
    }
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    let hasError = Object.values(error).some((e) => e.trim().length > 0);
    if (hasError) {
      console.log("Oops..! Invalid Inputs");
    } else {
      console.log("Successfully Submitted");
    }
  }
  return (
    <ShowForm
      error={error}
      formDetails={formDetails}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
}

export default Form;
