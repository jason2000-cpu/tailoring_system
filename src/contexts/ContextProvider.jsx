import { useApolloClient, useQuery } from "@apollo/client";
import PropTypes from "prop-types";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import { useEffect, useState } from "react";
import AppContext from "./AppContext";
import { FETCH_USER_QUERY } from "../mutations/userMutations";
import { HashLoadingSpinner } from "../components/user/UI/LoadingSpinner";
import { useNavigate } from "react-router";


function ContextProvider({ children }) {
    const [ user, setUser ] = useState({});
    const [ role, setRole ] = useState('')
    const [ isLoading, setIsLoading ] = useState(true);
    const [ theme, setTheme ] = useState('dark');
    const [ logo, setLogo ] = useState('');
    const [ business, setBusiness ] = useState({});
    const [ businessName, setBusinessName ] = useState('')
    const [ currency, setCurrency ] = useState('');
    const { data, loading, error, refetch } = useQuery(FETCH_USER_QUERY);
    const client = useApolloClient()

    const navigate = useNavigate();

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        setTheme(savedTheme);
        document.documentElement.classList.add(savedTheme);

        if (data && data.user) {
            const { user } = data.user;
            if (!user?.accountStatus) {
                Swal.fire({
                  title: "Account Deactivated",
                  html: "Contact Admin  for Further Support.",
                  timer: 10000,
                  timerProgressBar: true,
                  didOpen: () => {
                    const timer = Swal.getPopup().querySelector("b");
                    let timerInterval = setInterval(() => {
                      if (timer) timer.textContent = `${Swal.getTimerLeft()}`;
                    }, 100);
        
                    Swal.getPopup().addEventListener("close", () => clearInterval(timerInterval));
                  },
                }).then(() => {
                  navigate("/");
                });
              }

            console.log("CONTEXT USER:::", user)
            setUser(user)
            setRole(user?.role)
            setBusiness(user?.business);
            setCurrency(user?.business?.currency);
            setLogo(user?.business?.logo);
            setBusinessName(user?.business?.name)
            
            setIsLoading(false)
            // console.log("USER ROLE::", data.user.user.role)
        } else if(loading){
            setIsLoading(loading)
            console.log(loading)
        } else if(error) {
            const message = error.networkError?.result?.errors[0].message;
            console.log(error)
            if (message === 'Unauthorized') navigate("/")
            // console.log("ERROR MESSAGE:::", error.networkError.result.errors[0].message);
            error.graphQLErrors.some(err => console.log("Error CODE:::",err.extensions.code));
            client.clearStore();
            client.resetStore()
        }
    }, [data, loading, error, navigate, client])


    useEffect(() => {
        document.documentElement.classList.remove(theme === 'light' ? 'dark' : 'light');
        document.documentElement.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme])

    const val = {
        user, setUser,
        theme, setTheme,
        isLoading, setIsLoading,
        refetch, role, logo,
        currency,
        businessName, business
    }


    return (
        <AppContext.Provider value={val}>
            {
                loading ? <HashLoadingSpinner loading={isLoading} /> : children
            }
        </AppContext.Provider>
    )
}

ContextProvider.propTypes = {
    children: PropTypes.node.isRequired
}

export default ContextProvider;