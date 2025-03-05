import { gql } from "@apollo/client";

export const GET_BUSSINESS_ORDERS_QUERY = gql`
        query GetBusinessOrders {
            getBusinessOrders {
            businessOrders {
                client {
                Fname
                Sname
                email
                phone
                }
                clientId
                collectionDate
                description
                id
                item
                completionStatus
                payments {
                paidAmount
                totalAmount
                }
            }
            }
        }
`

export const GET_CLIENT_ORDER_QUERY = gql`
        query GetOrder($clientId: Int!) {
            getOrder(clientId: $clientId) {
                message
                orders {
                    completionStatus
                    description
                    id
                    item
                    collectionDate
                }
            }
        }
`

export const ADD_CUSTOMER_ORDER_MUTATION = gql`
        mutation AddOrder($input: AddOrderInput!) {
            addOrder(input: $input) {
            message
            status
            }
        }
`

export const UPDATE_CUSTOMER_ORDER_MUTATION = gql`
        mutation UpdateOrder($input: UpdateOrderInput!) {
            updateOrder(input: $input) {
            message
            status
            }
        }
`

export const DELETE_CUSTOMER_ORDER_MUTATION = gql`
        mutation DeleteOrder($orderIds: [String!]!) {
            deleteOrder(orderIds: $orderIds) {
            message
            status
            }
        }
`

export const ADD_PAYMENT_MUTATION = gql`
        mutation AddPayment($orderId: Int!, $paidAmount: Int!, $totalAmount: Int!) {
            addPayment(orderId: $orderId, paidAmount: $paidAmount, totalAmount: $totalAmount) {
            message
            status
            }
        }
`