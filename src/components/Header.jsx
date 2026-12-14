import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header() {

  const aboutUsContent = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id nisi praesentium cum voluptatem tenetur? Dolor placeat laborum enim unde, officiis dicta quasi possimus modi consequatur et. Animi enim at nisi.Tempora earum ullam odio saepe, est magnam fugit aliquid, non similique rerum in eum! Odit ut placeat quia quod quaerat nemo, laboriosam itaque perferendis aliquam perspiciatis autem impedit molestias reprehenderit!"
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          <img width={'40px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2LVAKyiRe_x6BfAXiXraBF8RZGLDGdoqA28ShFj2_fBWzOmHM7kvBqZFb&s=10" alt="Icon" />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1,fontFamily:"Roboto Slab",fontWeight:600 }}>
            <Link to={'/'} className='text-light text-decoration-none'>AI RBuilder</Link>
          </Typography>
          <Tooltip title={aboutUsContent}><Button color="inherit" className='fs-6' sx={{fontFamily:"Roboto Slab"}}>About Us</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header