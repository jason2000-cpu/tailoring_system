import AdSlider from "../components/login-page/AdSlider"
import LoginForm from "../components/login-page/LoginForm"

function LoginPage() {
    return (
        <div className="md:grid grid-cols-2 pt-6 md:px-16 min-h-screen">
            <div>
                <div className="px-6 md:px-0 md:ml-10 mt-4 flex items-center space-x-1">
                    <img src="/static/images/Vector.png" alt="S" />
                    <span className="text-xl font-heading font-semibold text-light-green">ANTIAGO</span>
                </div>
                <LoginForm />
            </div>
            <div className="hidden h-[95vh] md:flex bg-green-600 rounded-l-xl overflow-hidden">
                <AdSlider />
            </div>
        </div>
    )
}

export default LoginPage