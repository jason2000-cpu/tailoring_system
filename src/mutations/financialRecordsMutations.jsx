import { gql } from "@apollo/client";


export const GET_FINANCIAL_SUMMARY_QUERY = gql`
    query FinancialSummary($groupBy: String!) {
        financialSummary(groupBy: $groupBy) {
            date
            expenses
            income
            profit
        }
    }
`