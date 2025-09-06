import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import Box from "@mui/material/Box";

// import "./form.css";

const cities = [
  {
    value: "Select City",
    label: "Select City",
  },
  {
    value: "Madurai",
    label: "Madurai",
  },
  {
    value: "Coimbatore",
    label: "Coimbatore",
  },
  {
    value: "Chennai",
    label: "Chennai",
  },
  {
    value: "Salem",
    label: "Salem",
  },
];
function DisplayEnquiryForm({
  error,
  formDetails,
  handleChange,
  handleSubmit,
  city,
  setCity,
  setGender
}) {
  const [showPassword, setShowPassword] = useState(false);

  function handleCityChange(e){
    setCity(e.current.value)
  }

  return (
    <div
      className="main h-screen bg-cover bg-center w-full"
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundImage: "url(/assets/bg1.png)",
      }}
    >
      <h3 className="ml-24 leading-13">Nothing but a Placeholder || And Another Placeholder</h3>

      <div className="px-16  flex  justify-between  " style={{}}>
        <div className="leftSide text-center flex flex-col gap-5 justify-center items-center w-[45%]">
          <RocketLaunchIcon color="" className="text-[136px]" fontSize="24px" />
          <h1 className="text-7xl font-bold">Get In Touch</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error quia
            consequuntur corrupti ab maiores, vero, possimus odit repudiandae
            ipsam vitae sapiente enim, deleniti eum.
          </p>
        </div>
        <div className=" inputFields flex flex-col gap-5 p-4 w-[35%]  ">
          {Object.entries(formDetails).map(([key, value], index) => (
            <TextField
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: ".5rem" } }}
              key={index}
              id={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              variant="outlined"
              name={key}
              onChange={handleChange}
              value={value}
              helperText={
                error[key] ? (
                  <span style={{ color: "red" }}>{error[key]}</span>
                ) : (
                  " "
                )
              }
              required
              type={
                key === "password"
                  ? showPassword
                    ? "text"
                    : "password"
                  : "text"
              }
              InputProps={
                key === "password" && value
                  ? {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }
                  : {}
              }
            />
          ))}
          <div className="row2 flex justify-between text-[16px]">
            <div className="radios flex flex-col justify-center  gap-5">
              <label
                htmlFor="male"
                className="cursor-pointer  flex items-center gap-2"
              >
                <input
                  defaultChecked
                  onChange={setGender((prev)=>prev=="Male"?"Female":"Male")}
                  required
                  type="radio"
                  id="male"
                  value="Male"
                  name="gender"
                  className="cursor-pointer accent-blue-700 w-4 h-4"
                />{" "}
                Male
              </label>
              <label
                htmlFor="female"
                className="cursor-pointer flex items-center gap-2"
              >
                <input
                  type="radio"
                  id="female"
                  value="Female"
                  name="gender"
                  className="cursor-pointer accent-pink-600 w-4 h-4"
                />
                Female
              </label>
            </div>
            <div className="dropdown text-[20px] cursor-pointer flex items-center gap-5">
              <Box
                component="form"
                sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
                noValidate
                autoComplete="off"
              >
                <TextField
                  onChange={handleCityChange}
                  id="outlined-select-currency-native"
                  select
                  label="City"
                  // defaultValue="Madurai"
                  slotProps={{
                    select: {
                      native: true,
                    },
                  }}
                  helperText={
                city=="Select City" ? (
                  <span style={{ color: "red" }}>Please Enter Your City</span>
                ) : (
                  " "
                )
              }
                  required
                >
                  {cities.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </TextField>
              </Box>
            </div>
          </div>
          {/* <textarea className=" border-1 rounded-lg p-2 h-20" name="bio" id="bio" placeholder="Type Something..."></textarea> */}
          <TextField
            id="standard-multiline-static"
            label="Bio ( Optional ) "
            multiline
            rows={3}
            defaultValue=""
            placeholder="Type Something..."
            variant="standard"
          />
          <Button
            style={{ marginTop: "20px" }}
            variant="contained"
            endIcon={<SendIcon />}
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DisplayEnquiryForm;
