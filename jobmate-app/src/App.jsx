import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/Login/index'
import Home from './components/Home'
import ProtectedRoute from './components/ProtectedRoute'
import Jobs from './components/Jobs'
import JobDetailItemWrapper from './components/JobDetailItem'
import NotFound from './components/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route exact path='/jobs' element={<ProtectedRoute><Jobs/></ProtectedRoute>}/>
        <Route exact path='/jobs/:id' element={<ProtectedRoute><JobDetailItemWrapper/></ProtectedRoute>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App