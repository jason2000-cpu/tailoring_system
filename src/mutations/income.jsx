import { gql } from "@apollo/client";


export const GET_BUSINESS_INCOME_QUERY = gql`
    query GetBusinessIncome {
    getBusinessIncome {
            data {
                amount
                category
                description
                createdAt
                id
            }
            message
            success
        }
    }
`

export const GET_LAST_30D_INCOME = gql`
    query GetLast30DaysIncome {
        getLast30DaysIncome {
            message
            success
            total
        }
    }
`

export const ADD_BUSINESS_INCOME_MUTATION = gql`
    mutation AddIncome($input: addIncomeInput!) {
        addIncome(input: $input) {
            data {
                amount
                category
                description
            }
            message
            success
        }
    }
`

export const UPDATE_BUSINESS_INCOME_MUTATION = gql`
    mutation UpdateIncome($incomeId: String!, $amount: Int, $category: String, $description: String) {
        updateIncome(incomeId: $incomeId, amount: $amount, category: $category, description: $description) {
            message
            success
        }
    }
`

export const DELETE_BUSINESS_INCOME_MUTATION = gql`
    mutation DeleteIncome($incomeIds: [String!]!) {
        deleteIncome(incomeIds: $incomeIds) {
            message
            success
        }
    }
`
