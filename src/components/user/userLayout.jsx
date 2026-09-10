import PropTypes from "prop-types"
import Layout from "../Layout";


function UserLayout({ children }) {

    return (
      <Layout>
            <div>
              { children }
            </div>
      </Layout>
    )
}

UserLayout.propTypes = {
    children: PropTypes.node.isRequired
}

export default UserLayout
