import { Outlet } from 'react-router'
import { SharedCanvas } from '../components/SharedCanvas';

export const MainLayout = () => {
    return (
        <>
          <header>256 fes</header>
          <main>
            <Outlet />
          </main>
          <footer>footer</footer>
          <SharedCanvas/>
        </>
    );
}