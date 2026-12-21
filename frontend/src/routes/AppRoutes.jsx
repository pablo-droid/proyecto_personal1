import { Route, Routes } from 'react-router'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/public/HomePage'

export const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path='/' element={<HomePage/>}/>
        </Route>
      </Routes>
    </>
  )
}