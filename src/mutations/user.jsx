import { gql } from "@apollo/client";


export const FETCH_USER_QUERY = gql`
    query User($userId: String!) {
        user(userId: $userId) {
            message
            success
            data {
                Fname
                Sname
                email
                phone
                profile_url
                role
                accountStatus
                business {
                    currency
                    email
                    id
                    logo
                    name
                    phone
                    address
                }
            }
        }
    }
`

export const FETCH_ALL_USERS_QUERY = gql`
        query Users {
            users {
            message
            success
            data {
                id
                Fname
                Sname
                email
                phone
                role
                profile_url
                accountStatus
                business {
                    id
                    email
                    name
                    phone
                    address
                    logo
                }
            }
            }
        }
`

export const FORGOT_PASSWORD_REQUEST_MUTAION = gql`
        mutation PasswordResetRequest($email: String!) {
            passwordResetRequest(email: $email) {
                message
                success
            }
        }
`

export const UPDATE_USER_PROFILE_MUTATION = gql`
        mutation UpdateUserProfile($Fname: String, $Sname: String, $email: String, $phone: String, $password: String, $profile_url: String) {
            updateUserProfile(Fname: $Fname, Sname: $Sname, email: $email, phone: $phone, password: $password, profile_url: $profile_url) {
                message
                success
            }
        }
`

export const DELTE_USERS_MUTATION = gql`
        mutation DeleteUser($userIds: [String!]!) {
            deleteUser(userIds: $userIds) {
                message
                success
            }
        }
`


export const CREATE_USER_MUTATION = gql`
        mutation CreateUser($input: CreateUserInput!) {
            createUser(input: $input) {
                message
                success
            }
        }
`

export const ADMIN_UPDATE_USER_MUTATION = gql`
        mutation UpdateUser($input: UpdateUserInput!) {
            updateUser(input: $input) {
                message
                success
            }
        }
`

export const UPDATE_PROFILE_PIC = gql`
        mutation UpdateUserProfilePic($image: Upload!) {
            updateUserProfilePic(image: $image) {
                success
                message
            }
        }
`

export const TOGGLE_ACTIVATION_MUTATION = gql`
        mutation ToggleActivation($userId: String!) {
            toggleActivation(userId: $userId) {
            message
            success
            }
        }
`
