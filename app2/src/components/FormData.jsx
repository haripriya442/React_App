import { Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const FormData = () => {
    var[data,setdata] = useState({fname:"",place:"",age:""})
    const inputHandler = (e)=>{
        setdata({...data,[e.target.name]:e.target.value})
        console.log(data)
    }
  return (
    <div>
        <br></br>
        <Typography variant='h4'>Welcome to the Form</Typography>
        <br></br>
        <TextField variant='outlined' label ="Name"
        name='fname' value={data.fname} onChange={inputHandler}/>
        <br></br>
        <br></br>
        <TextField variant='outlined' label ="Place"
        name='place' value={data.place} onChange={inputHandler}/>
        <br></br>
        <br></br>
        <TextField variant='outlined' label ="Age"
         name='age' value={data.age} onChange={inputHandler}/>
        <br></br>
        <br></br>
        <Button variant='contained'>SUBMIT</Button>
    </div>
  )
}

export default FormData