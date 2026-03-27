import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const Text = () => {
    var[val,setval] = useState("")
  return (
    <div style={{marginTop:"15%"}}>
        <Typography variant='h4'>Welcome to {val}</Typography>
        <Button variant='contained' color='secondary'
         onClick={()=>{setval("Home")}}>
            Home
            </Button> &nbsp;
        <Button variant='contained' color='error'
        onClick={()=>{setval("Gallery")}}>
        Gallery
        </Button> &nbsp;
        <Button variant='contained' color='success'
        onClick={()=>{setval("Contact")}}>
            Contact
            </Button> &nbsp;
    </div>
  )
}

export default Text