import {TextField, Box} from "@mui/material";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import LocalPhoneRoundedIcon from '@mui/icons-material/LocalPhoneRounded';
import DraftsRoundedIcon from '@mui/icons-material/DraftsRounded';
import VpnKeyRoundedIcon from '@mui/icons-material/VpnKeyRounded';
import LocationCityRoundedIcon from '@mui/icons-material/LocationCityRounded';
import TextsmsRoundedIcon from '@mui/icons-material/TextsmsRounded';
import WcRoundedIcon from '@mui/icons-material/WcRounded';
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
  setError,
  formDetails,
  handleChange,
  handleSubmit,
  setGender,
}) {
  const [showPassword, setShowPassword] = useState(false);

  function handleBlur({name, value}){
    if(!value){
      setError((prev)=>({...prev,[name]:`${name} is required`}))
    }else{
      setError((prev)=>({...prev,[name]:"just for fun"}))
    }
  }

  return (
    <div
      className="main h-[100vh] bg-cover bg-center w-full overflow-hidden"
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundImage: "url(/assets/bg1.png)",
      }}
    >


      <div className="px-16  flex  justify-between mt-10 " style={{}}>
        <div className="leftSide text-center flex flex-col gap-5 justify-center items-center w-[45%]">
          <RocketLaunchIcon color="" className="text-[136px]" fontSize="24px" />
          <h1 className="text-7xl font-bold">Get In Touch</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error quia
            consequuntur corrupti ab maiores, vero, possimus odit repudiandae
            ipsam vitae sapiente enim, deleniti eum.
          </p>
        </div>
        <div className=" inputFields flex flex-col gap-5 p-12 w-[40%] bg-transparent ">
          <div className="row1 flex gap-2 w-full  justify-between">
            <Box display="flex" alignItems="center" gap={1}>
            <AccountCircleRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
            <TextField
              onBlur={handleBlur}
              sx={{
                "& .MuiOutlinedInput-root": { borderRadius: ".5rem" },
                "& .MuiFormHelperText-root": {
                  minHeight: "20px",
                },
              }}
              
              label="Full Name"
              variant="standard"
              name="fullName"
              onChange={handleChange}
              value={formDetails.fullName}
              helperText={
                error.fullName ? (
                  <span style={{ color: "red" }}>{error.fullName}</span>
                ) : (
                  " "
                )
              }
              required
            />
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <LocalPhoneRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": { borderRadius: ".5rem" },
                "& .MuiFormHelperText-root": {
                  minHeight: "20px",
                },
              }}
              label="Phone"
              variant="standard"
              name="phone"
              onChange={handleChange}
              onBlur={handleBlur}
              value={formDetails.phone}
              helperText={
                error.phone ? (
                  <span style={{ color: "red" }}>{error.phone}</span>
                ) : (
                  " "
                )
              }
              required
              />
              </Box>
          </div>
          <Box display="flex" alignItems="center" gap={1}>
              <DraftsRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
          <TextField
            sx={{width:"100%",
              "& .MuiOutlinedInput-root": { borderRadius: ".5rem" },
              "& .MuiFormHelperText-root": {
                minHeight: "20px",
              },
            }}
            label="Email"
            variant="standard"
              onBlur={handleBlur}
            name="email"
            onChange={handleChange}
            value={formDetails.email}
            helperText={
              error.email ? (
                <span style={{ color: "red" }}>{error.email}</span>
              ) : (
                " "
              )
            }
            required
            />
            </Box>
          <Box display="flex" alignItems="center" gap={1}>
              <VpnKeyRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
          <TextField
            sx={{width:"100%",
              "& .MuiOutlinedInput-root": { borderRadius: ".5rem" },
              "& .MuiFormHelperText-root": {
                minHeight: "20px",
              },
            }}
            label="Password"
            variant="standard"
            name="password"
            onChange={handleChange}
              onBlur={handleBlur}
            value={formDetails.password}
            helperText={
              error.password ? (
                <span style={{ color: "red" }}>{error.password}</span>
              ) : (
                " "
              )
            }
            required
            type={showPassword ? "text" : "password"}
            InputProps={
              formDetails.password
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
                </Box>
          <div className="row2 flex flex-col-reverse gap-4 justify-between text-[16px] items-start">
            <div className="dropdown text-[20px] cursor-pointer items-center">
              <Box display="flex" alignItems="center" gap={1}>
              <LocationCityRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
              <TextField
                variant="standard"
                name="city"
              onBlur={handleBlur}
                onChange={handleChange}
                value={formDetails.city}
                id="outlined-select-currency-native"
                select
                label="City"
                required
                sx={{
                  width: "435px",
                  "& .MuiFormHelperText-root": {
                    minHeight: "20px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: ".5rem",
                  },
                }}
                slotProps={{
                  select: {
                    native: true,
                  },
                }}
                helperText={
                  error.city ? (
                    <span style={{ color: "red" }}>
                      Please Select Your City
                    </span>
                  ) : (
                    " "
                  )
                }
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
                   <Box display="flex" alignItems="center" gap={1}>
            <TextsmsRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
          <TextField
            name="bio"
            sx={{ padding: "5px", width:"100%" }}
            id="standard-multiline-static"
            label="Message ( Optional )"
            onChange={handleChange}
            multiline
            rows={2}
            value={formDetails.bio}
            placeholder="Type Something..."
            variant="standard"
            />
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <WcRoundedIcon sx={{ color:'rgba(0,0,0,.7)' }} />
            
          <div className="radios flex mt-2  gap-5">
              <label
                htmlFor="male"
                className="cursor-pointer  flex items-center gap-2"
                >
                <input
                  defaultChecked
                  onChange={(e) => setGender(e.target.value)}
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
                  onChange={(e) => setGender(e.target.value)}
                  type="radio"
                  id="female"
                  value="Female"
                  name="gender"
                  className="cursor-pointer accent-pink-600 w-4 h-4"
                  />
                Female
              </label>
            </div> 
            </Box>
          <Button
            style={{ marginTop: "20px",backgroundColor:"rgba(0,0,180)" }}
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
