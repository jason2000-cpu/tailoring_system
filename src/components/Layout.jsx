import PropTypes from "prop-types"
import { ThemeProvider } from '@mui/material/styles';
import theme from "../MUI/Theme"
import SideBar from './user/SideBar'
import TopBar from './user/TopBar'
import { useContext } from "react";
import AppContext from "../contexts/app/AppContext";
import { HashLoadingSpinner } from "./user/UI/LoadingSpinner";
import { adminSideBarItems, userSideBarItems } from "../utils/sideBarItems";


function Layout({ children }) {
   const { user, isLoading } = useContext(AppContext);
   
    return (
      <ThemeProvider theme={theme}>
        <div>
          {
            isLoading ? <HashLoadingSpinner loading={isLoading} /> : (
              <div className="flex">
                <SideBar sideBarItems={ user?.role === 'USER' ? userSideBarItems : adminSideBarItems} />
                <div className="w-full min-w-0">
                  <TopBar />
                  <div>
                    { children }
                  </div>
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
