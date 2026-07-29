/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n    mutation UserLogin($input: SignupInput!) {\n        userLogin(input: $input) {\n            message\n            role\n            success\n        }\n    }\n": typeof types.UserLoginDocument,
    "\n    mutation UserLogout {\n        userLogout {\n            message\n            success\n        }\n    }\n": typeof types.UserLogoutDocument,
    "\n    query GetBusinesses {\n        getBusinesses {\n            message\n            success\n            data {\n                name\n                phone\n                email\n                address\n            }\n        }\n    }\n": typeof types.GetBusinessesDocument,
    "\n    mutation UpdateBusinessDetails($input: BusinessUpdateInput!) {\n        updateBusinessDetails(input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateBusinessDetailsDocument,
    "\n    mutation UpdateBusinessLogo($logo: Upload!) {\n        updateBusinessLogo(logo: $logo) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateBusinessLogoDocument,
    "\n    mutation DeleteBusiness($businessId: String!) {\n        deleteBusiness(businessId: $businessId) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteBusinessDocument,
    "\n    query GetBusinessClients {\n        getBusinessClients {\n            message\n            success\n            data {\n                Fname\n                Sname\n                activeOrder\n                email\n                id\n                phone\n                measurements {\n                    chest\n                    clientId\n                    hand\n                    height\n                    hips\n                    id\n                    shoulders\n                    waist\n                }\n            }\n        }\n    }\n": typeof types.GetBusinessClientsDocument,
    "\n    mutation AddClient($input: addClientInput!) {\n        addClient(input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.AddClientDocument,
    "\n    mutation UpdateClient($clientId: String!, $input: addClientInput) {\n        updateClient(clientId: $clientId, input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateClientDocument,
    "\n    mutation DeleteClient($clientIds: [String!]!) {\n        deleteClient(clientIds: $clientIds) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteClientDocument,
    "\n    query GetAllUserEvents {\n        getAllUserEvents {\n            data {\n                description\n                end\n                id\n                start\n                title\n                userId\n            }\n            message\n            success\n        }\n    }\n": typeof types.GetAllUserEventsDocument,
    "\n    mutation AddEvent($input: addEventInput!) {\n        addEvent(input: $input) {\n            data {\n                description\n                end\n                start\n                title\n            }\n            message\n            success\n        }\n    }\n": typeof types.AddEventDocument,
    "\n    mutation UpdateEvent($eventId: String, $input: addClientInput) {\n        updateEvent(eventId: $eventId, input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateEventDocument,
    "\n    mutation DeleteEvent($eventId: String!) {\n        deleteEvent(eventId: $eventId) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteEventDocument,
    "\n    query GetBusinessExpenses {\n        getBusinessExpenses {\n            data {\n                amount\n                category\n                createdAt\n                description\n                id\n            }\n            message\n            success\n        }\n    }\n": typeof types.GetBusinessExpensesDocument,
    "\n    query GetLast30DaysExpenses {\n        getLast30DaysExpenses {\n            success\n            total\n        }\n    }\n": typeof types.GetLast30DaysExpensesDocument,
    "\n    mutation AddExpense($input: addExpenseInput!) {\n        addExpense(input: $input) {\n            data {\n                amount\n                description\n                category\n            }\n            message\n            success\n        }\n    }\n": typeof types.AddExpenseDocument,
    "\n    mutation UpdateExpense($expenseId: String!, $amount: Float, $category: String, $description: String) {\n        updateExpense(expenseId: $expenseId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateExpenseDocument,
    "\n    mutation DeleteExpense($expenseIds: [String!]!) {\n        deleteExpense(expenseIds: $expenseIds) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteExpenseDocument,
    "\n    query FinancialSummary($input: getFinancialSummaryInput!) {\n        financialSummary(input: $input) {\n            data {\n                date\n                expenses\n                income\n                profit\n            }\n            message\n            success\n        }\n    }\n": typeof types.FinancialSummaryDocument,
    "\n    query GetBusinessIncome {\n    getBusinessIncome {\n            data {\n                amount\n                category\n                description\n                createdAt\n                id\n            }\n            message\n            success\n        }\n    }\n": typeof types.GetBusinessIncomeDocument,
    "\n    query GetLast30DaysIncome {\n        getLast30DaysIncome {\n            message\n            success\n        }\n    }\n": typeof types.GetLast30DaysIncomeDocument,
    "\n    mutation AddIncome($input: addIncomeInput!) {\n        addIncome(input: $input) {\n            data {\n                amount\n                category\n                description\n            }\n            message\n            success\n        }\n    }\n": typeof types.AddIncomeDocument,
    "\n    mutation UpdateIncome($incomeId: String!, $amount: Int, $category: String, $description: String) {\n        updateIncome(incomeId: $incomeId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateIncomeDocument,
    "\n    mutation DeleteIncome($incomeIds: [String!]!) {\n        deleteIncome(incomeIds: $incomeIds) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteIncomeDocument,
    "\n    mutation AddMeasurements($input: addMeasurementsInput!) {\n        addMeasurements(input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.AddMeasurementsDocument,
    "\n    query GetBusinessOrders {\n        getBusinessOrders {\n            data {\n                clientId\n                collectionDate\n                description\n                id\n                item\n                completionStatus\n                client {\n                    Fname\n                    Sname\n                    email\n                    phone\n                }\n                payments {\n                    paidAmount\n                    totalAmount\n                }\n            }\n            message\n            success\n        }\n    }\n": typeof types.GetBusinessOrdersDocument,
    "\n    query GetOrder($clientId: String!) {\n        getOrder(clientId: $clientId) {\n            data {\n                completionStatus\n                description\n                id\n                item\n                collectionDate\n            }\n            message\n            success\n        }\n    }\n": typeof types.GetOrderDocument,
    "\n    mutation AddOrder($input: addOrderInput!) {\n        addOrder(input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.AddOrderDocument,
    "\n    mutation UpdateOrder($input: updateOrderInput) {\n        updateOrder(input: $input) {\n            message\n            success\n        }\n    }\n": typeof types.UpdateOrderDocument,
    "\n    mutation DeleteOrder($orderIds: [String!]!) {\n        deleteOrder(orderIds: $orderIds) {\n            message\n            success\n        }\n    }\n": typeof types.DeleteOrderDocument,
    "\n    query User($userId: String!) {\n        user(userId: $userId) {\n            message\n            success\n            data {\n                Fname\n                Sname\n                email\n                phone\n                profile_url\n                role\n                accountStatus\n                business {\n                    currency\n                    email\n                    id\n                    logo\n                    name\n                    phone\n                    address\n                }\n            }\n        }\n    }\n": typeof types.UserDocument,
    "\n        query Users {\n            users {\n            message\n            success\n            data {\n                id\n                Fname\n                Sname\n                email\n                phone\n                role\n                profile_url\n                accountStatus\n                business {\n                    id\n                    email\n                    name\n                    phone\n                    address\n                    logo\n                }\n            }\n            }\n        }\n": typeof types.UsersDocument,
    "\n        mutation PasswordResetRequest($email: String!) {\n            passwordResetRequest(email: $email) {\n                message\n                success\n            }\n        }\n": typeof types.PasswordResetRequestDocument,
    "\n        mutation UpdateUserProfile($Fname: String, $Sname: String, $email: String, $phone: String, $password: String, $profile_url: String) {\n            updateUserProfile(Fname: $Fname, Sname: $Sname, email: $email, phone: $phone, password: $password, profile_url: $profile_url) {\n                message\n                success\n            }\n        }\n": typeof types.UpdateUserProfileDocument,
    "\n        mutation DeleteUser($userIds: [String!]!) {\n            deleteUser(userIds: $userIds) {\n                message\n                success\n            }\n        }\n": typeof types.DeleteUserDocument,
    "\n        mutation CreateUser($input: CreateUserInput!) {\n            createUser(input: $input) {\n                message\n                success\n            }\n        }\n": typeof types.CreateUserDocument,
    "\n        mutation UpdateUser($input: UpdateUserInput!) {\n            updateUser(input: $input) {\n                message\n                success\n            }\n        }\n": typeof types.UpdateUserDocument,
    "\n        mutation UpdateUserProfilePic($image: Upload!) {\n            updateUserProfilePic(image: $image) {\n                success\n                message\n            }\n        }\n": typeof types.UpdateUserProfilePicDocument,
    "\n        mutation ToggleActivation($userId: String!) {\n            toggleActivation(userId: $userId) {\n            message\n            success\n            }\n        }\n": typeof types.ToggleActivationDocument,
};
const documents: Documents = {
    "\n    mutation UserLogin($input: SignupInput!) {\n        userLogin(input: $input) {\n            message\n            role\n            success\n        }\n    }\n": types.UserLoginDocument,
    "\n    mutation UserLogout {\n        userLogout {\n            message\n            success\n        }\n    }\n": types.UserLogoutDocument,
    "\n    query GetBusinesses {\n        getBusinesses {\n            message\n            success\n            data {\n                name\n                phone\n                email\n                address\n            }\n        }\n    }\n": types.GetBusinessesDocument,
    "\n    mutation UpdateBusinessDetails($input: BusinessUpdateInput!) {\n        updateBusinessDetails(input: $input) {\n            message\n            success\n        }\n    }\n": types.UpdateBusinessDetailsDocument,
    "\n    mutation UpdateBusinessLogo($logo: Upload!) {\n        updateBusinessLogo(logo: $logo) {\n            message\n            success\n        }\n    }\n": types.UpdateBusinessLogoDocument,
    "\n    mutation DeleteBusiness($businessId: String!) {\n        deleteBusiness(businessId: $businessId) {\n            message\n            success\n        }\n    }\n": types.DeleteBusinessDocument,
    "\n    query GetBusinessClients {\n        getBusinessClients {\n            message\n            success\n            data {\n                Fname\n                Sname\n                activeOrder\n                email\n                id\n                phone\n                measurements {\n                    chest\n                    clientId\n                    hand\n                    height\n                    hips\n                    id\n                    shoulders\n                    waist\n                }\n            }\n        }\n    }\n": types.GetBusinessClientsDocument,
    "\n    mutation AddClient($input: addClientInput!) {\n        addClient(input: $input) {\n            message\n            success\n        }\n    }\n": types.AddClientDocument,
    "\n    mutation UpdateClient($clientId: String!, $input: addClientInput) {\n        updateClient(clientId: $clientId, input: $input) {\n            message\n            success\n        }\n    }\n": types.UpdateClientDocument,
    "\n    mutation DeleteClient($clientIds: [String!]!) {\n        deleteClient(clientIds: $clientIds) {\n            message\n            success\n        }\n    }\n": types.DeleteClientDocument,
    "\n    query GetAllUserEvents {\n        getAllUserEvents {\n            data {\n                description\n                end\n                id\n                start\n                title\n                userId\n            }\n            message\n            success\n        }\n    }\n": types.GetAllUserEventsDocument,
    "\n    mutation AddEvent($input: addEventInput!) {\n        addEvent(input: $input) {\n            data {\n                description\n                end\n                start\n                title\n            }\n            message\n            success\n        }\n    }\n": types.AddEventDocument,
    "\n    mutation UpdateEvent($eventId: String, $input: addClientInput) {\n        updateEvent(eventId: $eventId, input: $input) {\n            message\n            success\n        }\n    }\n": types.UpdateEventDocument,
    "\n    mutation DeleteEvent($eventId: String!) {\n        deleteEvent(eventId: $eventId) {\n            message\n            success\n        }\n    }\n": types.DeleteEventDocument,
    "\n    query GetBusinessExpenses {\n        getBusinessExpenses {\n            data {\n                amount\n                category\n                createdAt\n                description\n                id\n            }\n            message\n            success\n        }\n    }\n": types.GetBusinessExpensesDocument,
    "\n    query GetLast30DaysExpenses {\n        getLast30DaysExpenses {\n            success\n            total\n        }\n    }\n": types.GetLast30DaysExpensesDocument,
    "\n    mutation AddExpense($input: addExpenseInput!) {\n        addExpense(input: $input) {\n            data {\n                amount\n                description\n                category\n            }\n            message\n            success\n        }\n    }\n": types.AddExpenseDocument,
    "\n    mutation UpdateExpense($expenseId: String!, $amount: Float, $category: String, $description: String) {\n        updateExpense(expenseId: $expenseId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n": types.UpdateExpenseDocument,
    "\n    mutation DeleteExpense($expenseIds: [String!]!) {\n        deleteExpense(expenseIds: $expenseIds) {\n            message\n            success\n        }\n    }\n": types.DeleteExpenseDocument,
    "\n    query FinancialSummary($input: getFinancialSummaryInput!) {\n        financialSummary(input: $input) {\n            data {\n                date\n                expenses\n                income\n                profit\n            }\n            message\n            success\n        }\n    }\n": types.FinancialSummaryDocument,
    "\n    query GetBusinessIncome {\n    getBusinessIncome {\n            data {\n                amount\n                category\n                description\n                createdAt\n                id\n            }\n            message\n            success\n        }\n    }\n": types.GetBusinessIncomeDocument,
    "\n    query GetLast30DaysIncome {\n        getLast30DaysIncome {\n            message\n            success\n        }\n    }\n": types.GetLast30DaysIncomeDocument,
    "\n    mutation AddIncome($input: addIncomeInput!) {\n        addIncome(input: $input) {\n            data {\n                amount\n                category\n                description\n            }\n            message\n            success\n        }\n    }\n": types.AddIncomeDocument,
    "\n    mutation UpdateIncome($incomeId: String!, $amount: Int, $category: String, $description: String) {\n        updateIncome(incomeId: $incomeId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n": types.UpdateIncomeDocument,
    "\n    mutation DeleteIncome($incomeIds: [String!]!) {\n        deleteIncome(incomeIds: $incomeIds) {\n            message\n            success\n        }\n    }\n": types.DeleteIncomeDocument,
    "\n    mutation AddMeasurements($input: addMeasurementsInput!) {\n        addMeasurements(input: $input) {\n            message\n            success\n        }\n    }\n": types.AddMeasurementsDocument,
    "\n    query GetBusinessOrders {\n        getBusinessOrders {\n            data {\n                clientId\n                collectionDate\n                description\n                id\n                item\n                completionStatus\n                client {\n                    Fname\n                    Sname\n                    email\n                    phone\n                }\n                payments {\n                    paidAmount\n                    totalAmount\n                }\n            }\n            message\n            success\n        }\n    }\n": types.GetBusinessOrdersDocument,
    "\n    query GetOrder($clientId: String!) {\n        getOrder(clientId: $clientId) {\n            data {\n                completionStatus\n                description\n                id\n                item\n                collectionDate\n            }\n            message\n            success\n        }\n    }\n": types.GetOrderDocument,
    "\n    mutation AddOrder($input: addOrderInput!) {\n        addOrder(input: $input) {\n            message\n            success\n        }\n    }\n": types.AddOrderDocument,
    "\n    mutation UpdateOrder($input: updateOrderInput) {\n        updateOrder(input: $input) {\n            message\n            success\n        }\n    }\n": types.UpdateOrderDocument,
    "\n    mutation DeleteOrder($orderIds: [String!]!) {\n        deleteOrder(orderIds: $orderIds) {\n            message\n            success\n        }\n    }\n": types.DeleteOrderDocument,
    "\n    query User($userId: String!) {\n        user(userId: $userId) {\n            message\n            success\n            data {\n                Fname\n                Sname\n                email\n                phone\n                profile_url\n                role\n                accountStatus\n                business {\n                    currency\n                    email\n                    id\n                    logo\n                    name\n                    phone\n                    address\n                }\n            }\n        }\n    }\n": types.UserDocument,
    "\n        query Users {\n            users {\n            message\n            success\n            data {\n                id\n                Fname\n                Sname\n                email\n                phone\n                role\n                profile_url\n                accountStatus\n                business {\n                    id\n                    email\n                    name\n                    phone\n                    address\n                    logo\n                }\n            }\n            }\n        }\n": types.UsersDocument,
    "\n        mutation PasswordResetRequest($email: String!) {\n            passwordResetRequest(email: $email) {\n                message\n                success\n            }\n        }\n": types.PasswordResetRequestDocument,
    "\n        mutation UpdateUserProfile($Fname: String, $Sname: String, $email: String, $phone: String, $password: String, $profile_url: String) {\n            updateUserProfile(Fname: $Fname, Sname: $Sname, email: $email, phone: $phone, password: $password, profile_url: $profile_url) {\n                message\n                success\n            }\n        }\n": types.UpdateUserProfileDocument,
    "\n        mutation DeleteUser($userIds: [String!]!) {\n            deleteUser(userIds: $userIds) {\n                message\n                success\n            }\n        }\n": types.DeleteUserDocument,
    "\n        mutation CreateUser($input: CreateUserInput!) {\n            createUser(input: $input) {\n                message\n                success\n            }\n        }\n": types.CreateUserDocument,
    "\n        mutation UpdateUser($input: UpdateUserInput!) {\n            updateUser(input: $input) {\n                message\n                success\n            }\n        }\n": types.UpdateUserDocument,
    "\n        mutation UpdateUserProfilePic($image: Upload!) {\n            updateUserProfilePic(image: $image) {\n                success\n                message\n            }\n        }\n": types.UpdateUserProfilePicDocument,
    "\n        mutation ToggleActivation($userId: String!) {\n            toggleActivation(userId: $userId) {\n            message\n            success\n            }\n        }\n": types.ToggleActivationDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UserLogin($input: SignupInput!) {\n        userLogin(input: $input) {\n            message\n            role\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UserLogin($input: SignupInput!) {\n        userLogin(input: $input) {\n            message\n            role\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UserLogout {\n        userLogout {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UserLogout {\n        userLogout {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetBusinesses {\n        getBusinesses {\n            message\n            success\n            data {\n                name\n                phone\n                email\n                address\n            }\n        }\n    }\n"): (typeof documents)["\n    query GetBusinesses {\n        getBusinesses {\n            message\n            success\n            data {\n                name\n                phone\n                email\n                address\n            }\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateBusinessDetails($input: BusinessUpdateInput!) {\n        updateBusinessDetails(input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateBusinessDetails($input: BusinessUpdateInput!) {\n        updateBusinessDetails(input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateBusinessLogo($logo: Upload!) {\n        updateBusinessLogo(logo: $logo) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateBusinessLogo($logo: Upload!) {\n        updateBusinessLogo(logo: $logo) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteBusiness($businessId: String!) {\n        deleteBusiness(businessId: $businessId) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteBusiness($businessId: String!) {\n        deleteBusiness(businessId: $businessId) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetBusinessClients {\n        getBusinessClients {\n            message\n            success\n            data {\n                Fname\n                Sname\n                activeOrder\n                email\n                id\n                phone\n                measurements {\n                    chest\n                    clientId\n                    hand\n                    height\n                    hips\n                    id\n                    shoulders\n                    waist\n                }\n            }\n        }\n    }\n"): (typeof documents)["\n    query GetBusinessClients {\n        getBusinessClients {\n            message\n            success\n            data {\n                Fname\n                Sname\n                activeOrder\n                email\n                id\n                phone\n                measurements {\n                    chest\n                    clientId\n                    hand\n                    height\n                    hips\n                    id\n                    shoulders\n                    waist\n                }\n            }\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddClient($input: addClientInput!) {\n        addClient(input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddClient($input: addClientInput!) {\n        addClient(input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateClient($clientId: String!, $input: addClientInput) {\n        updateClient(clientId: $clientId, input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateClient($clientId: String!, $input: addClientInput) {\n        updateClient(clientId: $clientId, input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteClient($clientIds: [String!]!) {\n        deleteClient(clientIds: $clientIds) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteClient($clientIds: [String!]!) {\n        deleteClient(clientIds: $clientIds) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetAllUserEvents {\n        getAllUserEvents {\n            data {\n                description\n                end\n                id\n                start\n                title\n                userId\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetAllUserEvents {\n        getAllUserEvents {\n            data {\n                description\n                end\n                id\n                start\n                title\n                userId\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddEvent($input: addEventInput!) {\n        addEvent(input: $input) {\n            data {\n                description\n                end\n                start\n                title\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddEvent($input: addEventInput!) {\n        addEvent(input: $input) {\n            data {\n                description\n                end\n                start\n                title\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateEvent($eventId: String, $input: addClientInput) {\n        updateEvent(eventId: $eventId, input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateEvent($eventId: String, $input: addClientInput) {\n        updateEvent(eventId: $eventId, input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteEvent($eventId: String!) {\n        deleteEvent(eventId: $eventId) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteEvent($eventId: String!) {\n        deleteEvent(eventId: $eventId) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetBusinessExpenses {\n        getBusinessExpenses {\n            data {\n                amount\n                category\n                createdAt\n                description\n                id\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetBusinessExpenses {\n        getBusinessExpenses {\n            data {\n                amount\n                category\n                createdAt\n                description\n                id\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetLast30DaysExpenses {\n        getLast30DaysExpenses {\n            success\n            total\n        }\n    }\n"): (typeof documents)["\n    query GetLast30DaysExpenses {\n        getLast30DaysExpenses {\n            success\n            total\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddExpense($input: addExpenseInput!) {\n        addExpense(input: $input) {\n            data {\n                amount\n                description\n                category\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddExpense($input: addExpenseInput!) {\n        addExpense(input: $input) {\n            data {\n                amount\n                description\n                category\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateExpense($expenseId: String!, $amount: Float, $category: String, $description: String) {\n        updateExpense(expenseId: $expenseId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateExpense($expenseId: String!, $amount: Float, $category: String, $description: String) {\n        updateExpense(expenseId: $expenseId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteExpense($expenseIds: [String!]!) {\n        deleteExpense(expenseIds: $expenseIds) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteExpense($expenseIds: [String!]!) {\n        deleteExpense(expenseIds: $expenseIds) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query FinancialSummary($input: getFinancialSummaryInput!) {\n        financialSummary(input: $input) {\n            data {\n                date\n                expenses\n                income\n                profit\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query FinancialSummary($input: getFinancialSummaryInput!) {\n        financialSummary(input: $input) {\n            data {\n                date\n                expenses\n                income\n                profit\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetBusinessIncome {\n    getBusinessIncome {\n            data {\n                amount\n                category\n                description\n                createdAt\n                id\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetBusinessIncome {\n    getBusinessIncome {\n            data {\n                amount\n                category\n                description\n                createdAt\n                id\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetLast30DaysIncome {\n        getLast30DaysIncome {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetLast30DaysIncome {\n        getLast30DaysIncome {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddIncome($input: addIncomeInput!) {\n        addIncome(input: $input) {\n            data {\n                amount\n                category\n                description\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddIncome($input: addIncomeInput!) {\n        addIncome(input: $input) {\n            data {\n                amount\n                category\n                description\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateIncome($incomeId: String!, $amount: Int, $category: String, $description: String) {\n        updateIncome(incomeId: $incomeId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateIncome($incomeId: String!, $amount: Int, $category: String, $description: String) {\n        updateIncome(incomeId: $incomeId, amount: $amount, category: $category, description: $description) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteIncome($incomeIds: [String!]!) {\n        deleteIncome(incomeIds: $incomeIds) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteIncome($incomeIds: [String!]!) {\n        deleteIncome(incomeIds: $incomeIds) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddMeasurements($input: addMeasurementsInput!) {\n        addMeasurements(input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddMeasurements($input: addMeasurementsInput!) {\n        addMeasurements(input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetBusinessOrders {\n        getBusinessOrders {\n            data {\n                clientId\n                collectionDate\n                description\n                id\n                item\n                completionStatus\n                client {\n                    Fname\n                    Sname\n                    email\n                    phone\n                }\n                payments {\n                    paidAmount\n                    totalAmount\n                }\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetBusinessOrders {\n        getBusinessOrders {\n            data {\n                clientId\n                collectionDate\n                description\n                id\n                item\n                completionStatus\n                client {\n                    Fname\n                    Sname\n                    email\n                    phone\n                }\n                payments {\n                    paidAmount\n                    totalAmount\n                }\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetOrder($clientId: String!) {\n        getOrder(clientId: $clientId) {\n            data {\n                completionStatus\n                description\n                id\n                item\n                collectionDate\n            }\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    query GetOrder($clientId: String!) {\n        getOrder(clientId: $clientId) {\n            data {\n                completionStatus\n                description\n                id\n                item\n                collectionDate\n            }\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddOrder($input: addOrderInput!) {\n        addOrder(input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation AddOrder($input: addOrderInput!) {\n        addOrder(input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateOrder($input: updateOrderInput) {\n        updateOrder(input: $input) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation UpdateOrder($input: updateOrderInput) {\n        updateOrder(input: $input) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteOrder($orderIds: [String!]!) {\n        deleteOrder(orderIds: $orderIds) {\n            message\n            success\n        }\n    }\n"): (typeof documents)["\n    mutation DeleteOrder($orderIds: [String!]!) {\n        deleteOrder(orderIds: $orderIds) {\n            message\n            success\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query User($userId: String!) {\n        user(userId: $userId) {\n            message\n            success\n            data {\n                Fname\n                Sname\n                email\n                phone\n                profile_url\n                role\n                accountStatus\n                business {\n                    currency\n                    email\n                    id\n                    logo\n                    name\n                    phone\n                    address\n                }\n            }\n        }\n    }\n"): (typeof documents)["\n    query User($userId: String!) {\n        user(userId: $userId) {\n            message\n            success\n            data {\n                Fname\n                Sname\n                email\n                phone\n                profile_url\n                role\n                accountStatus\n                business {\n                    currency\n                    email\n                    id\n                    logo\n                    name\n                    phone\n                    address\n                }\n            }\n        }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        query Users {\n            users {\n            message\n            success\n            data {\n                id\n                Fname\n                Sname\n                email\n                phone\n                role\n                profile_url\n                accountStatus\n                business {\n                    id\n                    email\n                    name\n                    phone\n                    address\n                    logo\n                }\n            }\n            }\n        }\n"): (typeof documents)["\n        query Users {\n            users {\n            message\n            success\n            data {\n                id\n                Fname\n                Sname\n                email\n                phone\n                role\n                profile_url\n                accountStatus\n                business {\n                    id\n                    email\n                    name\n                    phone\n                    address\n                    logo\n                }\n            }\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation PasswordResetRequest($email: String!) {\n            passwordResetRequest(email: $email) {\n                message\n                success\n            }\n        }\n"): (typeof documents)["\n        mutation PasswordResetRequest($email: String!) {\n            passwordResetRequest(email: $email) {\n                message\n                success\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation UpdateUserProfile($Fname: String, $Sname: String, $email: String, $phone: String, $password: String, $profile_url: String) {\n            updateUserProfile(Fname: $Fname, Sname: $Sname, email: $email, phone: $phone, password: $password, profile_url: $profile_url) {\n                message\n                success\n            }\n        }\n"): (typeof documents)["\n        mutation UpdateUserProfile($Fname: String, $Sname: String, $email: String, $phone: String, $password: String, $profile_url: String) {\n            updateUserProfile(Fname: $Fname, Sname: $Sname, email: $email, phone: $phone, password: $password, profile_url: $profile_url) {\n                message\n                success\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation DeleteUser($userIds: [String!]!) {\n            deleteUser(userIds: $userIds) {\n                message\n                success\n            }\n        }\n"): (typeof documents)["\n        mutation DeleteUser($userIds: [String!]!) {\n            deleteUser(userIds: $userIds) {\n                message\n                success\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation CreateUser($input: CreateUserInput!) {\n            createUser(input: $input) {\n                message\n                success\n            }\n        }\n"): (typeof documents)["\n        mutation CreateUser($input: CreateUserInput!) {\n            createUser(input: $input) {\n                message\n                success\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation UpdateUser($input: UpdateUserInput!) {\n            updateUser(input: $input) {\n                message\n                success\n            }\n        }\n"): (typeof documents)["\n        mutation UpdateUser($input: UpdateUserInput!) {\n            updateUser(input: $input) {\n                message\n                success\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation UpdateUserProfilePic($image: Upload!) {\n            updateUserProfilePic(image: $image) {\n                success\n                message\n            }\n        }\n"): (typeof documents)["\n        mutation UpdateUserProfilePic($image: Upload!) {\n            updateUserProfilePic(image: $image) {\n                success\n                message\n            }\n        }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        mutation ToggleActivation($userId: String!) {\n            toggleActivation(userId: $userId) {\n            message\n            success\n            }\n        }\n"): (typeof documents)["\n        mutation ToggleActivation($userId: String!) {\n            toggleActivation(userId: $userId) {\n            message\n            success\n            }\n        }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;