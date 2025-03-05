import PropTypes from "prop-types";
import { adminSideBarItems } from "../../utils/sideBarItems";
import Layout from "../Layout";


function AdminLayout({ children }) {
    return (
      <Layout sideBarItems={adminSideBarItems}>
        { children}
      </Layout>
    )
}

AdminLayout.propTypes = {
    children: PropTypes.node.isRequired
}

export default AdminLayout;