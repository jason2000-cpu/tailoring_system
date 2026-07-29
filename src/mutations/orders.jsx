import { gql } from "@apollo/client";

export const GET_BUSSINESS_ORDERS_QUERY = gql`
    query GetBusinessOrders {
        getBusinessOrders {
            data {
                clientId
                collectionDate
                description
                id
                item
                completionStatus
                client {
                    Fname
                    Sname
                    email
                    phone
                }
                payments {
                    paidAmount
                    totalAmount
                }
            }
            message
            success
        }
    }
`

export const GET_CLIENT_ORDER_QUERY = gql`
    query GetOrder($clientId: String!) {
        getOrder(clientId: $clientId) {
            data {
                completionStatus
                description
                id
                item
                collectionDate
            }
            message
            success
        }
    }
`

export const ADD_CUSTOMER_ORDER_MUTATION = gql`
    mutation AddOrder($input: addOrderInput!) {
        addOrder(input: $input) {
            message
            success
        }
    }
`

export const UPDATE_CUSTOMER_ORDER_MUTATION = gql`
    mutation UpdateOrder($input: updateOrderInput) {
        updateOrder(input: $input) {
            message
            success
        }
    }
`

export const DELETE_CUSTOMER_ORDER_MUTATION = gql`
    mutation DeleteOrder($orderIds: [String!]!) {
        deleteOrder(orderIds: $orderIds) {
            message
            success
        }
    }
`
