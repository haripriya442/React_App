import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    let name="Meera"
    var [fname,setfname]=useState("Meenakshi")
    const nameChange = ()=>{
        setfname("Afsal")
    }
  return (
    <div>
        <Typography variant='h3'>Welcome {name}</Typography>
        <Typography variant='h3'>Welcome {fname}</Typography>
        <Button variant='contained' onClick={()=>{setfname("John")}}>Change</Button>
        <Button variant='contained' onClick={nameChange}>Swap</Button>
    </div>
  )
}

export default StateBasics