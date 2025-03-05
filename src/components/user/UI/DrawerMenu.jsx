import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { NavLink } from 'react-router';
import { useMutation } from '@apollo/client';
import { useApolloClient } from '@apollo/client';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { BiLogOutCircle } from 'react-icons/bi';
import { userSideBarItems, adminSideBarItems } from '../../../utils/sideBarItems';
import AppContext from '../../../contexts/AppContext';
import { LOGOUT_MUTATION } from '../../../mutations/authMutations';


function DrawerMenu({ open, setOpen}) {
  const { role, logo, businessName } = useContext(AppContext);
  const [ userLogout ] = useMutation(LOGOUT_MUTATION);
  const navigate = useNavigate();
  const client = useApolloClient();
  const { setUser } = useContext(AppContext);

  const navItems = role === "ADMIN" ? adminSideBarItems : userSideBarItems

  const handleLogout = async () => {
    try {
        const response = await userLogout();
        const { status, message } = response.data.userLogout;
        console.log(status, message);
        if (status === 'Success') {
            setUser(null)
            await client.clearStore();
            navigate("/")
        }
    } catch(error) {
        console.log(error)
    }
}

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box className="flex flex-col justify-between py-2 h-full" sx={{ width: 200 }} role="presentation" onClick={toggleDrawer(false)}>
      <div>
          <div className='flex items-center pl-6 space-x-2'>
                <img src={logo} alt={ businessName} />
                <span className='font-rubik '>{businessName?.split(" ")[0]} </span>
            </div>
          <List>
            {navItems.map((item, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    {
                        React.createElement( item.logo, { size: 20, className: "text-light-green"})
                    }
                  </ListItemIcon>
                    <NavLink 
                        to={item.path} key={item.id}
                        className={({ isActive }) =>
                            `${isActive ? "text-light-green" : ""}flex items-center cursor-pointer space-x-2`
                        } 
                        >
                            <ListItemText primary={item.name} />
                    </NavLink>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
      </div>

      <div onClick={handleLogout} className="flex items-center justify-center mb-2 space-x-2 cursor-pointer">
          <BiLogOutCircle size={24} className="text-light-green" />
          <span className="font-semibold">Logout</span>
      </div>
    </Box>
  );

  return (
    <div>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
}


DrawerMenu.propTypes = {
    open: PropTypes.bool.isRequired,
    setOpen: PropTypes.func.isRequired,
}


export default DrawerMenu;