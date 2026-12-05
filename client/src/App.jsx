import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import YourDay from './pages/YourDay'
import AddHabit from './pages/AddHabit'
import Growth from './pages/Growth'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <Layout>
              <YourDay />
            </Layout>
          }
        />

        <Route
          path="/habits"
          element={
            <Layout>
              <AddHabit />
            </Layout>
          }
        />

        <Route
          path="/growth"
          element={
            <Layout>
              <Growth />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}
export default App