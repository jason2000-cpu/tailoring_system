import { gql } from "@apollo/client";



export const GET_BUSSINESS_CUSTOMERS_QUERY = gql`
    query GetBusinessClients {
        getBusinessClients {
            message
            success
            data {
                Fname
                Sname
                activeOrder
                email
                id
                phone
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
    mutation AddClient($input: addClientInput!) {
        addClient(input: $input) {
            message
            success
        }
    }
`

export const UPDATE_CUSTOMER_MUTATION = gql`
    mutation UpdateClient($clientId: String!, $input: addClientInput) {
        updateClient(clientId: $clientId, input: $input) {
            message
            success
        }
    }
`

export const DELETE_CUSTOMER_MUTATION = gql`
    mutation DeleteClient($clientIds: [String!]!) {
        deleteClient(clientIds: $clientIds) {
            message
            success
        }
    }
`
