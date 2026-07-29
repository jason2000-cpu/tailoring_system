import { gql } from "@apollo/client";


export  const GET_USER_EVENTS_QUERY = gql`
    query GetAllUserEvents {
        getAllUserEvents {
            data {
                description
                end
                id
                start
                title
                userId
            }
            message
            success
        }
    }
`

export const ADD_USER_EVENT_MUTATION = gql`
    mutation AddEvent($input: addEventInput!) {
        addEvent(input: $input) {
            data {
                description
                end
                start
                title
            }
            message
            success
        }
    }
`

export const UPDATE_USER_EVENT_MUTATION = gql`
    mutation UpdateEvent($eventId: String, $input: addClientInput) {
        updateEvent(eventId: $eventId, input: $input) {
            message
            success
        }
    }
`

export const DELETE_USER_EVENT_MUTATION = gql`
    mutation DeleteEvent($eventId: String!) {
        deleteEvent(eventId: $eventId) {
            message
            success
        }
    }
`
