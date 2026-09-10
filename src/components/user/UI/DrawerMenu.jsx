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
import { BiLogOutCircle } from 'react-icons/bi';
import { userSideBarItems, adminSideBarItems } from '../../../utils/sideBarItems';
import AppContext from '../../../contexts/app/AppContext';
import { LOGOUT_MUTATION } from '../../../mutations/auth';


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
    <Box className="flex flex-col justify-between py-4 h-full bg-green-600" sx={{ width: 240 }} role="presentation" onClick={toggleDrawer(false)}>
      <div>
          <div className='flex items-center pl-5 pb-6 space-x-2'>
                <img className="h-8 w-8 object-contain" src={logo} alt={ businessName} />
                <span className='font-heading font-semibold text-white'>{businessName?.split(" ")[0]}</span>
            </div>
          <List className="px-2 space-y-1">
            {navItems.map((item, index) => (
              <ListItem key={index} disablePadding>
                <NavLink
                    to={item.path} key={item.id}
                    className={({ isActive }) =>
                        `${isActive ? "bg-white text-green-700" : "text-green-50"} w-full flex items-center gap-3 rounded-lg px-3 py-2.5`
                    }
                    >
                        {({ isActive }) => (
                            <>
                                {React.createElement(item.logo, { size: 20, className: isActive ? "text-green-700 shrink-0" : "text-green-50 shrink-0" })}
                                <span className="text-sm font-semibold font-heading">{item.name}</span>
                            </>
                        )}
                </NavLink>
              </ListItem>
            ))}
          </List>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 mx-2 py-2.5 rounded-lg text-green-50 hover:bg-white/10 transition-colors"
      >
          <BiLogOutCircle size={20} />
          <span className="text-sm font-semibold">Logout</span>
      </button>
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
