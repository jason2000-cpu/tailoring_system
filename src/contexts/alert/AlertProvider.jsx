import { useState, useCallback } from "react";
import PropTypes from "prop-types";
import AlertHandler from '../../components/AlertHandler';
import { AlertContext } from "./AlertContext";



export function AlertProvider({ children }) {
    const [ message, setMessage ] = useState('');
    const [ severity, setSeverity ] = useState('info');
    const [ openAlert, setOpenAlert ] = useState(false);

    const notify = useCallback((msg, sev = 'info') => {
        setMessage(msg);
        setSeverity(sev);
        setOpenAlert(true);
    }, [])

    return (
        <AlertContext.Provider value={{ notify }}>
            { children }
            <AlertHandler 
                severity={severity}
                openAlert={openAlert}
                setOpenAlert={setOpenAlert}
                message={message}
            />
        </AlertContext.Provider>
    )
}


AlertProvider.propTypes = {
    children: PropTypes.node.isRequired
}
