import { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useQuery } from '@apollo/client';
import Autocomplete from '@mui/material/Autocomplete';
import { GET_BUSSINESS_CUSTOMERS_QUERY } from '../../../../mutations/customersResolvers';
import PropTypes from 'prop-types';

function SearchClientInput({ register, onValueChange }) {
    const { data, loading, error } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);
    const [options, setOptions] = useState([]);

    useEffect(() => {
        if (data) {
            const { businessClients } = data.getBusinessClients;

            const customerOptions = businessClients.map(customer => ({
                label: `${customer.Fname} ${customer.Sname}`,
                value: customer.id,
            }));

            setOptions(customerOptions);
        }
    }, [data]);

    if (loading) {
        return <TextField fullWidth label="Loading clients..." disabled />;
    }

    if (error) {
        console.error("ERROR ON CLIENT SEARCH INPUT:::", error);
        return <TextField fullWidth label="Error loading clients" error />;
    }

    return (
        <Stack spacing={2} sx={{ width: '100%' }}>
            <Autocomplete
                id="client-search-input"
                options={options}
                getOptionLabel={(option) => {
                    if (typeof option === 'string') {
                        return option;
                    }
                    return option?.label ?? '';
                }}
                isOptionEqualToValue={(option, value) => option.value === value?.value}
                onChange={(event, selectedOption) => {
                    onValueChange(selectedOption); // Update the parent component with the selected option
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        {...register("customerId")}
                        label="Search client"
                        required
                        InputProps={{
                            ...params.InputProps,
                            type: 'search',
                        }}
                    />
                )}
                renderOption={(props, option) => (
                    <li {...props} key={option.value}>
                        {option.label}
                    </li>
                )}
            />
        </Stack>
    );
}

SearchClientInput.propTypes = {
    register: PropTypes.func.isRequired, // From react-hook-form
    onValueChange: PropTypes.func, // Callback when an option is selected
};

SearchClientInput.defaultProps = {
    onValueChange: () => {}, // Default to no-op if not provided
};

export default SearchClientInput;
