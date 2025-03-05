import { gql } from "@apollo/client";   



export const GET_BUSINESSES = gql`
        query Businesses {
            getBusinesses {
            businesses {
                name
                phone
                email
            }
            message
            status
            }
        }
`
export const UPDATE_BUSINESS_DETAILS = gql`
        mutation UpdateBusinessDetails($businessId: Int!, $name: String, $logo: String, $phone: String, $email: String, $currency: String, $address: String) {
            updateBusinessDetails(businessId: $businessId, name: $name, logo: $logo, phone: $phone, email: $email, currency: $currency, address: $address) {
                message
                status
            }
        }
`

export const DELETE_BUSINESS = gql`
        mutation DeleteBusiness($businessId: Int!) {
            deleteBusiness(businessId: $businessId) {
            message
            status
            }
        }
`