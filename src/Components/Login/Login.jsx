import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Context } from '../Context/Context'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


export default function Login() {
  let { Token ,  setToken  } =  useContext(Context);
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState(null);

  let navigate = useNavigate()
   let schema =  z.object({
    email : z.email("!invalid Email "),
    password : z.string().regex(   /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ , "Ex.Abc@1234" ),
  })
 
  const form = useForm({
    defaultValues:{
      email:"",
      password:"",
    },
    resolver:zodResolver(schema)
  })

let { register , handleSubmit  , formState } = form;
  
function Login(values){
    /* Start Loading */
    setLoading(true)
    axios.post(  `https://linked-posts.routemisr.com/users/signin` ,  values )
    .then(  (res)=>{
         if(res.data.message== "success"){
          localStorage.setItem( "userToken"  , res.data.token  )
          setToken(res.data.token )
            navigate("/");
        /* Stop Loading */
          setLoading(false)
         }
    } )
    .catch((err)=>{
        setError(err.response.data.error)
        /* Stop Loading */
        setLoading(false)
    })
   
}


  return <>
        
    <div className='container p-3 text-secondary'>

        <h4 className='w-50 mx-auto my-4'>Login</h4>
          
        <Form onSubmit={ handleSubmit(Login)  } className=' w-50 mx-auto'>
          {error ? <h5 className='bg-red mb-3 rounded-2xl text-center text-white '>{error}</h5> :"" }
          
         
          {/* Email Input */}
          <Form.Group controlId="formBasicEmail" className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" {...register("email")} name="email" placeholder="Enter email "  />
              { formState.errors.email ?  <p className='text-red'>{formState.errors.email.message}</p> : ""  }
          </Form.Group>

          {/* Password Input */}
          <Form.Group controlId="formBasicPassword" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" {...register("password")} name="password" placeholder="Password"  />
              { formState.errors.password ?  <p className='text-red'>{formState.errors.password.message}</p> : ""  }
          </Form.Group>

            <Button variant="primary" disabled = {loading} type="submit">
                { loading  ? <i className='fa fa-spin fa-spinner'></i> :  "Login"  }
            </Button>
        </Form>

        </div>
        </>
}
