import { gql } from "@apollo/client";


export  const GET_USER_EVENTS_QUERY = gql`
    query Events {
        getAllUserEvents {
        events {
            description
            end
            id
            start
            title
            userId
        }
        message
        status
        }
    }
`

export const ADD_USER_EVENT_MUTATION = gql`
    mutation AddEvent($title: String!, $start: Date!, $end: Date!, $description: String!) {
        addEvent(title: $title, start: $start, end: $end, description: $description) {
        message
        status
        }
    }
`

export const UPDATE_USER_EVENT_MUTATION = gql`
    mutation UpdateEvent($eventId: Int!, $title: String, $start: Date, $end: Date, $description: String) {
        updateEvent(eventId: $eventId, title: $title, start: $start, end: $end, description: $description) {
        message
        status
        }
    }
`

export const DELETE_USER_EVENT_MUTATION = gql`
    mutation DeleteEvent($eventId: Int!) {
        deleteEvent(eventId: $eventId) {
        message
        status
        }
    }
`