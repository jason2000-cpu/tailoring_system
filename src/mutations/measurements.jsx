import { gql } from "@apollo/client";


export const ADD_MEASUREMENTS_MUTATION = gql`
    mutation AddMeasurements($input: addMeasurementsInput!) {
        addMeasurements(input: $input) {
            message
            success
        }
    }
`
