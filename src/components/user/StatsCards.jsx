import CustomersCard from "./UI/CustomersCard";
import ExpensesStatCard from "./UI/ExpensesStatCard";
import IncomeStatCard from "./UI/IncomeStatCard";
import PendingOrdersCard from "./UI/PendingOrdersCard";


function StatsCards() {
    return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <CustomersCard />
            <PendingOrdersCard />
            <IncomeStatCard />
            <ExpensesStatCard />
          </div>
    )
}

export default StatsCards;
