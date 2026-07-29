import { gql } from '@apollo/client'


export const LOGIN_MUTATION = gql`
    mutation UserLogin($input: SignupInput!) {
        userLogin(input: $input) {
            message
            role
            success
        }
    }
`

export const LOGOUT_MUTATION = gql`
    mutation UserLogout {
        userLogout {
            message
            success
        }
    }
`
