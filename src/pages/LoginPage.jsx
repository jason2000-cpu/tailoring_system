import AdSlider from "../components/login-page/AdSlider"
import LoginForm from "../components/login-page/LoginForm"

function LoginPage() {
    return (
        <div className="md:grid grid-cols-2 pt-6 md:px-16">
            <div className="">
                <div className="ml-6 md:ml-10 mt-4 flex space-x-1">
                    <img src="/static/images/Vector.png" alt="S" />
                    <span className="text-xl font-rubik text-light-green">ANTIAGO</span>
                </div>
                <LoginForm />
            </div>
            <div className="hidden h-[95vh] md:flex border bg-light-green">
                <AdSlider />
            </div>
        </div>
    )
}

export default LoginPage