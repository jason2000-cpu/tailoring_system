import { gql } from "@apollo/client";


export const GET_NOTIFICATIONS_QUERY = gql`
    query GetNotifications {
        getNotifications {
            message
            success
            data {
                id
                message
                type
                read
                createdAt
            }
        }
    }
`

export const MARK_NOTIFICATION_AS_READ_MUTATION = gql`
    mutation MarkNotificationAsRead {
        markNotificationAsRead {
            message
            success
            data {
                id
                message
                type
                read
                createdAt
            }
        }
    }
`
