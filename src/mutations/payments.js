import { gql } from "@apollo/client";


export const ADD_PAYMENT_MUTATION = gql`
    mutation AddPayment($orderId: String!, $paidAmount: Float, $totalAmount: Float) {
        addPayment(orderId: $orderId, paidAmount: $paidAmount, totalAmount: $totalAmount) {
            message
            success
        }
    }
`
