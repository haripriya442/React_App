import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    var[count,setcount] = useState(0)
    return(
    <div style={{marginTop:"20%"}}>
        <Typography variant='h4'>Count: {count}</Typography>
        <Button variant='contained' color='success'
        onClick={()=>{setcount(++count)}}>
         +
        </Button> &nbsp;
        <Button variant='contained' color='error'
        onClick={()=>{setcount(--count)}}>
           -
            </Button> &nbsp;

    </div>
  )
}

export default Counter