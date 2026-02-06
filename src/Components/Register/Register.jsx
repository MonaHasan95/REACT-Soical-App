import React from 'react'

import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useForm } from 'react-hook-form';
import z, { email, object } from "zod"
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Register() {

  let [loading, setLoading] = useState(false);
  let [error, setError] = useState(null);


  let navigation = useNavigate()

  let validation = z.object({
    name: z.string().min(1, "Please enter a valid name").max(20, "Max 20 characters"),
    email: z.email("Please enter a valid email"),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Must contain capital & small char, a number, symbol"),
    rePassword: z.string(),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(date=> {let inputDate = new Date(date); let today = new Date(); today.setHours(0,0,0,0); return inputDate < today;}, 'Please select a valid date'),
    gender: z.enum(['male', 'female'], 'Please select a gender')
  }).refine(object => {return object.password == object.rePassword}, {error:"Password doesn't match", path: ['rePassword']})

  let form = useForm({
    defaultValues: {
      name:"",
      email:"",
      password:"",
      rePassword:"",
      dateOfBirth:"",
      gender:""
    },
    resolver: zodResolver(validation),
  })

  //------------'handleSubmit' carries the form's data
  let {register, handleSubmit, formState} = form;

  //let {onChange, onBlur, name, ref} = register("");

  function Register(formData){
    setLoading(true);
    axios
      .post(`https://linked-posts.routemisr.com/users/signup`, formData)
      .then(data => {
        if (data.data.message == 'success') {
          navigation('/login');
          setLoading(false);
        }
      })
      .catch(err => {
        setError(err.response.data.error);
        setLoading(false);
      });

  }

  return (
    <div className='container p-3 text-secondary'>
      <h4 className='w-50 mx-auto mb-4'>Register</h4>
      <Form onSubmit={handleSubmit(Register)} className='w-50 mx-auto'>
        {error? (<p className="fw-bold bg-danger text-center text-white ">{error}</p>):('')}
        <Form.Group className="mb-3" controlId="formGridName">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" {...register("name")} name='name' placeholder="Enter your name" />
          {formState.errors.name ? (<p className="text-red">{formState.errors.name.message}</p>) : ('')}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formGridEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" {...register("email")} name='email' placeholder="Enter your email" />
          {formState.errors.email ? (<p className="text-red">{formState.errors.email.message}</p>) : ('')}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formGridPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" {...register("password")} name='password' placeholder="Password" />
          {formState.errors.password ? (<p className="text-red">{formState.errors.password.message}</p>) : ('')}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formReEnterPassword">
          <Form.Label>Re-enter Password</Form.Label>
          <Form.Control type="password" {...register("rePassword")} name='rePassword' placeholder="Re-enter Password" />
          {formState.errors.rePassword ? (<p className="text-red">{formState.errors.rePassword.message}</p>) : ('')}
        </Form.Group>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="formBirthDate">
            <Form.Label>Birth</Form.Label>
            <Form.Control type='date' {...register("dateOfBirth")} name='dateOfBirth' />
            {formState.errors.dateOfBirth ? (<p className="text-red">{formState.errors.dateOfBirth.message}</p>) : ('')}
          </Form.Group>

          <fieldset>
            <Form.Group className="mb-3">
              <Form.Label as="legend" column sm={2}>
                Gender
              </Form.Label>
              <Col className=' d-flex gap-4' sm={10}>
                <Form.Check
                  type="radio"
                  label="Male"
                  {...register("gender")}
                  value="male"
                  name="gender"
                  id="formHorizontalRadios1"
                />
                <Form.Check
                  type="radio"
                  label="Female"
                  {...register("gender")}
                  value="female"
                  name="gender"
                  id="formHorizontalRadios2"
                />
              </Col>
              {formState.errors.gender ? (<p className="text-red">{formState.errors.gender.message}</p>) : ('')}
            </Form.Group>
          </fieldset>

        </Row>

        <Button disabled={loading} variant="primary" type="submit">
          {loading ? <i className="fa fa-spin fa-spinner" aria-hidden="true"></i> : 'Submit'}
        </Button>
      </Form>

    </div>
  )
}
