import PropTypes from "prop-types"
import { ThemeProvider } from '@mui/material/styles';
import theme from "../MUI/Theme"
import SideBar from './user/SideBar'
import TopBar from './user/TopBar'
import { useContext } from "react";
import AppContext from "../contexts/AppContext";
import { HashLoadingSpinner } from "./user/UI/LoadingSpinner";
import { adminSideBarItems, userSideBarItems } from "../utils/sideBarItems";


function Layout({ children }) {
   const { user, isLoading } = useContext(AppContext);
   
    return (
      <ThemeProvider theme={theme}>
        <div className="flex ">
          {
            isLoading ? <HashLoadingSpinner loading={isLoading} /> : (
              <div className="flex">
                <SideBar sideBarItems={ user?.role === 'USER' ? userSideBarItems : adminSideBarItems} />
                <div>
                  <TopBar />
                  { children }
                </div>
              </div>
            )
          }
          
        </div>
      </ThemeProvider>
    )
}

Layout.propTypes = {
    children: PropTypes.node.isRequired,
}

export default Layout