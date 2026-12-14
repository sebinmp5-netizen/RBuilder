import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { RiFileEditFill } from 'react-icons/ri';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaXmark } from 'react-icons/fa6';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit() {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen} style={{color:'brown'}} className='btn'><RiFileEditFill className='fs-3'/>Edit CV</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{backgroundColor:'black',width:'100%',padding:'10px',color:'white'}}>
            Edit Resume Details
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal */}
            <div>
              <h3>Personal Details</h3>
              <div className="row p-3">
                <TextField id="standard-basic-name" label="FullName" variant="standard" />
                <TextField id="standard-basic-loc" label="Location" variant="standard" />

                <FormControl variant="standard">
                  <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
                  <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Job">
                    <MenuItem value={'Job'}>Job</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
            {/* contact */}
            <div>
              <h3>Contact Details</h3>
                <div className="row p-3">
                  <TextField id="standard-basic-email" label="Email" variant="standard" />
                  <TextField id="standard-basic-num" label="Contact Number" variant="standard" />
                  <TextField id="standard-basic-linkedIn" label="LinkedIn Link" variant="standard" />
                  <TextField id="standard-basic-github" label="GitHub Link" variant="standard" />
                </div>
            </div>
            {/* education */}
            <div>
            <h3>Educational Details</h3>
              <div className="row p-3">
                <TextField id="standard-basic-degree" label="Bachelor's Degree" variant="standard" />
                <TextField id="standard-basic-college" label="College/University Name" variant="standard" />
                <TextField id="standard-basic-year" label="Year of Greduation" variant="standard" />
              </div>
            </div>
            {/* skills */}
            <div>
              <h3>Skills</h3>
              <div className='d-fex p-3'>
                <input type="text" placeholder='Add New Skill' className="form-control" />
                <Button>ADD</Button>
              </div>
              <div className="d-flex p-3 justify-content-center flex-wrap">
                {/* all skills - duplicate */}
                <Button variant='contained' sx={{backgroundColor:'brown'}}>Skill <FaXmark /></Button>
              </div>
            </div>
            {/* summary */}
            <div>
              <h3>Summary</h3>
              <div className="row p-3">
                <TextField id='summary' label="summary" multiline variant='standard'></TextField>
              </div>
            </div>
            {/* update Button */}
            <button className='btn text-light mt-3' style={{backgroundColor:'brown'}}>Update CV</button>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit