import { gql } from '@apollo/client'


export const LOGIN_MUTATION = gql`
        mutation UserLogin($email: String!, $password: String!) {
            userLogin(email: $email, password: $password) {
            message
            status
            role
            }
        }
`

export const LOGOUT_MUTATION = gql`
        mutation UserLogout {
            userLogout {
                message
                status
            }
        }
`