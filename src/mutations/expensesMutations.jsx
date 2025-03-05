import { gql } from "@apollo/client";


export const GET_BUSINESS_EXPENSES_QUERY = gql`
        query GetBusinessExpenses {
            getBusinessExpenses {
            message
            status
            businessExpenses {
                amount
                category
                createdAt
                description
                id
            }
        }
    }
`

export const GET_LAST_30D_EXPENSES = gql`
        query GetLast30DaysExpenses {
            getLast30DaysExpenses {
            message
            total
            status
            }
        }
`

export const ADD_BUSINESS_EXPENSE_MUTATION = gql`
        mutation AddExpense($amount: Float!, $description: String!, $category: String!) {
            addExpense(amount: $amount, description: $description, category: $category) {
            message
            status
            }
        }
`

export const UPDATE_BUSINESS_EXPENSE_MUTATION = gql`
        mutation UpdateExpense($expenseId: Int!, $amount: Float, $description: String, $category: String) {
            updateExpense(expenseId: $expenseId, amount: $amount, description: $description, category: $category) {
            message
            status
            }
        }
`

export const DELETE_BUSINESS_EXPENSE_MUTATION = gql`
        mutation DeleteExpense($expenseIds: [String!]!) {
            deleteExpense(expenseIds: $expenseIds) {
            message
            status
            }
        }
`