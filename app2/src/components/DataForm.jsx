import { Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const DataForm = () => {
    var[val,setval] = useState()
    var[out,setout]=useState()
    const inputHandler =(e)=>{
        console.log(e.target.value)
        setval(e.target.value)
   
    }
    const submitHandler = ()=>{
        setout(val)
    }
  return (
    <div style={{marginTop:"15%"}}>
        <Typography variant='h4'>Heyh {out}</Typography>
        <br></br>
        <TextField variant='outlined' label ="Enter your name here"
        onChange={inputHandler}/>
        <br></br>
        <br></br>
        <Button variant='contained' onClick={submitHandler}>SUBMIT</Button>
    </div>
  )
}

export default DataForm