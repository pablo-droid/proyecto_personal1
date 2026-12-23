import { Route, Routes } from 'react-router'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/public/HomePage'
import { PublicRoutes } from './PublicRoutes'
import { PrivateRoutes } from './PrivateRoutes'
import { LoginPage } from '../pages/public/LoginPage'
import { RegisterPage } from '../pages/public/RegisterPage'
import { ProfilePage } from '../pages/private/ProfilePage'

export const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path='/' element={<HomePage/>}/>

          <Route element={<PublicRoutes/>}>
            <Route path='/login' element={<LoginPage/>}/>
            <Route path='/register' element={<RegisterPage/>}/>
          </Route>

          <Route element={<PrivateRoutes requiredRoles={['user']}/>}>
            <Route path='/profile' element={<ProfilePage/>}/>
          </Route>
        </Route>
      </Routes>
    </>
  )
}