import { useState } from "react";
import UserLayout from "../components/user/userLayout";
import Tabs from "../components/UI/Tabs";
import Income from "../components/user/expInc-page/income/Income";
import Expenses from "../components/user/expInc-page/expenses/Expenses";

const tabs = [
  { value: "income", label: "Income" },
  { value: "expenses", label: "Expenses" },
];

function ExpIncPage() {
  const [ active, setActive ] = useState('income')


    return (
        <UserLayout>
                <div className="p-4 md:p-6 space-y-6">
                    <Tabs tabs={tabs} active={active} onChange={setActive} />
                    {
                        active === 'income' ?
                            <Income />:
                            <Expenses />
                    }
                </div>
        </UserLayout>
    )
}

export default ExpIncPage;