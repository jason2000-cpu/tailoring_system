import { gql } from "@apollo/client";


export const ADD_MEASUREMENTS_MUTATION = gql`
        mutation AddMeasurements($input: MeasurementsInput) {
            addMeasurements(input: $input) {
                message
                status
            }
        }
`