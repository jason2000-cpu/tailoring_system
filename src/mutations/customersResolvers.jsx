import { gql } from "@apollo/client";



export const GET_BUSSINESS_CUSTOMERS_QUERY = gql`
        query GetBusinessClients {
            getBusinessClients {
            message
            status
            businessClients {
                id
                Fname
                Sname
                email
                phone
                activeOrder
                measurements {
                chest
                clientId
                hand
                height
                hips
                id
                shoulders
                waist
                }
            }
            }
        }
`

export const ADD_CUSTOMER_MUTATION = gql`
        mutation AddClient($input: AddClientInput!) {
            addClient(input: $input) {
            message
            status
            }
        }
`

export const UPDATE_CUSTOMER_MUTATION = gql`
        mutation UpdateClient($input: UpdateClientInput) {
            updateClient(input: $input) {
            message
            status
            }
        }
`

export const DELETE_CUSTOMER_MUTATION = gql`
        mutation DeleteClient($clientIds: [String!]!) {
            deleteClient(clientIds: $clientIds) {
                message
                status
            }
        }
`