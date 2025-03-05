import { useState } from "react";
import UserLayout from "../components/user/userLayout";
import IncExpBtns from "../components/user/expInc-page/UI/IncExpBtns";
import Income from "../components/user/expInc-page/income/Income";
import Expenses from "../components/user/expInc-page/expenses/Expenses";


function ExpIncPage() {
  const [ active, setActive ] = useState('income')
 

    return (
        <UserLayout>
                <div className="w-[99%] px-2 md:px-4 flex flex-col justify-center">
                    <IncExpBtns active={active} setActive={setActive} />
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