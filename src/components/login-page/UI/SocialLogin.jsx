// import axios from 'axios'
import { useNavigate } from 'react-router'
import { LoginSocialGoogle } from 'reactjs-social-login'


// const REDIRECT_URI = "http://localhost:3000/dashboard"


function AuthAccounts() {
	const navigate = useNavigate();

	const handleResolve = async ({ provider, data }) => {
		console.log(provider, data)
        if (data) {
            navigate('/dashboard')
        }

	}

	const handleReject = (err) => {
		console.log(err);
	}

	return (
		<div className="">
			<LoginSocialGoogle
				client_id={import.meta.env.VITE_GOOGLE_CLIENT_ID}
				scope="openid profile email"
				discoveryDocs="claims_supported"
				access_type="offline"
				// redirect_uri={REDIRECT_URI}
				onResolve={handleResolve}

				onReject={handleReject}

				>
				<div className="flex items-center px-10 space-x-6 md:space-x-24 h-8 py-5 rounded-xl cursor-pointer border border-custom-gray ">
					<img src="/static/images/google.png" alt="Google" />
                    <span className='font-raleway'> Continue with Google</span>
				</div>
			</LoginSocialGoogle>
		</div>
	);
}

export default AuthAccounts;