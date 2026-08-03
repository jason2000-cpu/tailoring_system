import PropTypes from "prop-types"
import StatsCards from "./StatsCards"
import Layout from "../Layout";


function UserLayout({ children }) {

    return (
      <Layout>
            <StatsCards />
            <div className="">
              { children }
            </div>
      </Layout>
    )
}

UserLayout.propTypes = {
    children: PropTypes.node.isRequired
}

export default UserLayout
