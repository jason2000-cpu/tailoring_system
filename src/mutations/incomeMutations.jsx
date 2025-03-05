import { gql } from "@apollo/client";


export const GET_BUSINESS_INCOME_QUERY = gql`
        query GetBusinessIncome {
            getBusinessIncome {
            message
            status
            businessIncome {
                amount
                category
                createdAt
                description
                id
            }
            }
        }
`

export const GET_LAST_30D_INCOME = gql`
        query GetLast30DaysIncome {
            getLast30DaysIncome {
            message
            status
            total
            }
        }
`

export const ADD_BUSINESS_INCOME_MUTATION = gql`
        mutation AddIncome($amount: Float!, $description: String!, $category: String!) {
            addIncome(amount: $amount, description: $description, category: $category) {
            message
            status
            }
        }
`

export const UPDATE_BUSINESS_INCOME_MUTATION = gql`
        mutation UpdateIncome($incomeId: Int!, $amount: Float, $description: String, $category: String) {
            updateIncome(incomeId: $incomeId, amount: $amount, description: $description, category: $category) {
            message
            status
            }
        }
`

export const DELETE_BUSINESS_INCOME_MUTATION = gql`
        mutation DeleteIncome($incomeIds: [String!]!) {
            deleteIncome(incomeIds: $incomeIds) {
            message
            status
            }
        }
`