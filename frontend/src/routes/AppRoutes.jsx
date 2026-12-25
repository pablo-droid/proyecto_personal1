import { Navigate, Route, Routes } from 'react-router'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/public/HomePage'
import { PublicRoutes } from './PublicRoutes'
import { PrivateRoutes } from './PrivateRoutes'
import { LoginPage } from '../pages/public/LoginPage'
import { RegisterPage } from '../pages/public/RegisterPage'
import { ProfilePage } from '../pages/private/ProfilePage'
import { UploadPage } from '../pages/private/UploadPage'
import { MyUploadsPage } from '../pages/private/MyUploadsPage'
import { FavoritesPage } from '../pages/private/FavoritesPage'
import { AdminPage } from '../pages/private/AdminPage'
import { UsersPage } from '../pages/private/UsersPage'
import { PostsPage } from '../pages/private/PostsPage'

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
            <Route path='/upload' element={<UploadPage/>}/>
            <Route path='/my_uploads' element={<MyUploadsPage/>}/>
            <Route path='/favorites' element={<FavoritesPage/>}/>
          </Route>

          <Route element={<PrivateRoutes requiredRoles={['admin']}/>}>
            <Route path='/admin' element={<AdminPage/>}>
              <Route path='users' element={<UsersPage/>} />
              <Route path='posts' element={<PostsPage/>} />
            </Route>
          </Route>

          <Route path='*' element={<Navigate replace to='/'/>}/>
        </Route>
      </Routes>
    </>
  )
}