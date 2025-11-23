import React from 'react'
import { Routes,Route } from 'react-router-dom'

import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Students from './pages/Students'
import PageNotFound from './pages/PageNotFound'

import NavBar from './components/NavBar'

import StudentDetailPage from './pages/StudentDetailPage'
import Profile from './pages/Profile'
import Marks from './pages/Marks'
import Attendance from './pages/Attendance'

const App = () => {
  return (
    <>
    <NavBar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/students' element={<Students/>}/>

      <Route path='students/:sid' element={<StudentDetailPage/>}>
      </Route>
      <Route path='students/:sid/pro' element={<Profile/>}/>
      <Route path='students/:sid/mar' element={<Marks/>}/>
      <Route path='students/:sid/att' element={<Attendance/>}/>

      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    
    </>
  )
}

export default App
