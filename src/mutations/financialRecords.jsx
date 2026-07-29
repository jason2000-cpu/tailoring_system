import { gql } from "@apollo/client";


export const GET_FINANCIAL_SUMMARY_QUERY = gql`
    query FinancialSummary($input: getFinancialSummaryInput!) {
        financialSummary(input: $input) {
            data {
                date
                expenses
                income
                profit
            }
            message
            success
        }
    }
`
