import { BrowserRouter, Route, Routes } from 'react-router'
import { ApolloProvider } from '@apollo/client'
import apolloClient from './mutations/apolloClient'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import FogortPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ClientsPage from './pages/ClientsPage'
import OrdersPage from './pages/OrdersPage'
import ExpIncPage from './pages/ExpIncPage'
import CalendarPage from './pages/CalendarPage'
import SettingsPage from './pages/SettingsPage'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedLayout from './pages/IndexPage'
import OrdersHistoryPage from './pages/OrdersHistoryPage'
import { AlertProvider } from './contexts/alert/AlertProvider'

function App() {

  return (
    <BrowserRouter>
      <ApolloProvider client={apolloClient}>
        <AlertProvider>
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/forgot-password" element={<FogortPasswordPage />} />
              <Route path="/password-reset" element={<ResetPasswordPage />} />
              <Route element={<ProtectedLayout />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/customers" element={<ClientsPage /> } />
                  <Route path="/orders" element={<OrdersPage /> } />
                  <Route path="/exp-inc" element={<ExpIncPage />} />
                  <Route path="/history" element={<OrdersHistoryPage />} />
                  <Route path="/calendar"  element={<CalendarPage />} />
                  <Route path="/settings"  element={<SettingsPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
              </Route>
            </Routes>
        </AlertProvider>
      </ApolloProvider>
    </BrowserRouter>
  )
}

export default App
