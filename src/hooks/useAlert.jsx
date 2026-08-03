import {  useContext } from 'react';
import { AlertContext } from '../contexts/alert/AlertContext';

export function useAlert  () {
    const context = useContext(AlertContext);

    if (!context) {
        throw new Error('useAlert must be withing an AlertProvider')
    }

    return context;
}
