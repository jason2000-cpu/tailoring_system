import { ApolloClient, InMemoryCache } from '@apollo/client'

const apolloClient = new ApolloClient({
    uri: import.meta.env.VITE_BASE_URL,
    cache: new InMemoryCache(),
    credentials: 'include'
})

export default apolloClient
