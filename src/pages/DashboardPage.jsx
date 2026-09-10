import IncomeExpenseProfitChart from "../components/user/dashboard-page/IncomeExpenseProfitChar"
import StatsCards from "../components/user/StatsCards"
import UserLayout from "../components/user/userLayout"


function DashboardPage() {
    return (
      <UserLayout>
        <div className="p-4 md:p-6 space-y-6">
          <StatsCards />
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <IncomeExpenseProfitChart />
          </div>
        </div>
      </UserLayout>
    )
}

export default DashboardPage
