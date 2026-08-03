import CustomersCard from "./UI/CustomersCard";
import ExpensesStatCard from "./UI/ExpensesStatCard";
import IncomeStatCard from "./UI/IncomeStatCard";
import PendingOrdersCard from "./UI/PendingOrdersCard";


function StatsCards() {
    return (
          <div className="px-6 space-y-8 md:space-y-0 md:flex justify-between py-6  ">
            <CustomersCard />
            <PendingOrdersCard />
            <IncomeStatCard />
            <ExpensesStatCard />
          </div>
    )
}

export default StatsCards;
