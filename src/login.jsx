import { useForm } from "react-hook-form"
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login(){
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

   const onSubmit = async (data) => {
    console.log(data);
    try{
    const  res= await axios.post( "https://reqres.in/api/login",
      {
        email:data.email,
        password:data.password,
      },
      {
        headers:{
           "x-api-key": "reqres-free-v1", 
        },
      }
    );
    localStorage.setItem("token",res.data.token);
    console.log("token",res.data.token);
   
    navigate("/dashboard");
  }catch(err){
    alert("login failed");
  }
   
  };


    return(
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-xs">
            <form  onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h2>LOGIN</h2>
                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                 type="email" placeholder="email" {...register("email", { required:{value:true,message:'email is required'} })} />
                  {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                <input  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                 type="password" placeholder="password" {...register("password",{required:{value:true,message:'password is required'}})}/>
                 {errors.password&&<p className="text-sm text-red-600">{errors.password.message}</p>}
                <button className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" 
                 type="submit">submit</button>
            </form>

        </div>
        </div>
    
    )

}
export default Login
