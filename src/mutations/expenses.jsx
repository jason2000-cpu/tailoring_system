import { gql } from "@apollo/client";


export const GET_BUSINESS_EXPENSES_QUERY = gql`
    query GetBusinessExpenses {
        getBusinessExpenses {
            data {
                amount
                category
                createdAt
                description
                id
            }
            message
            success
        }
    }
`

export const GET_LAST_30D_EXPENSES = gql`
    query GetLast30DaysExpenses {
        getLast30DaysExpenses {
            success
            total
        }
    }
`

export const ADD_BUSINESS_EXPENSE_MUTATION = gql`
    mutation AddExpense($input: addExpenseInput!) {
        addExpense(input: $input) {
            data {
                amount
                description
                category
            }
            message
            success
        }
    }
`

export const UPDATE_BUSINESS_EXPENSE_MUTATION = gql`
    mutation UpdateExpense($expenseId: String!, $amount: Float, $category: String, $description: String) {
        updateExpense(expenseId: $expenseId, amount: $amount, category: $category, description: $description) {
            message
            success
        }
    }
`

export const DELETE_BUSINESS_EXPENSE_MUTATION = gql`
    mutation DeleteExpense($expenseIds: [String!]!) {
        deleteExpense(expenseIds: $expenseIds) {
            message
            success
        }
    }
`
