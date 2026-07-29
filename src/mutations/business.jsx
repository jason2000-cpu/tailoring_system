import { gql } from "@apollo/client";   



export const GET_BUSINESSES = gql`
    query GetBusinesses {
        getBusinesses {
            message
            success
            data {
                name
                phone
                email
                address
            }
        }
    }
`
export const UPDATE_BUSINESS_DETAILS = gql`
    mutation UpdateBusinessDetails($input: BusinessUpdateInput!) {
        updateBusinessDetails(input: $input) {
            message
            success
        }
    }
`

export const UPDATE_BUSINESS_LOGO = gql`
    mutation UpdateBusinessLogo($logo: Upload!) {
        updateBusinessLogo(logo: $logo) {
            message
            success
        }
    }
`

export const DELETE_BUSINESS = gql`
    mutation DeleteBusiness($businessId: String!) {
        deleteBusiness(businessId: $businessId) {
            message
            success
        }
    }
`
