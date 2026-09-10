import PropTypes from 'prop-types';
import StatCard from '../UI/StatCard';

function AdminStatsCards({ usersTotal, loading }) {
    return (
        <StatCard
            icon="/static/images/customers.png"
            iconAlt="Users"
            label="Total Users"
            value={usersTotal}
            path="/admin"
            loading={loading}
        />
    )
}

AdminStatsCards.propTypes = {
    usersTotal: PropTypes.number,
    loading: PropTypes.bool,
}

export default AdminStatsCards;
