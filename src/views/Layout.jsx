import {useEffect} from 'react';
import {Outlet, Link} from 'react-router-dom';
import {useUserContext} from '../hooks/contextHooks';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <div>
      <nav>
        <h1>My React Hooks App</h1>
        <Link to="/">Home</Link> |
        {!user ? (
          <Link to="/login">Login</Link>
        ) : (
          <>
            <Link to="/upload">Upload</Link> |<Link to="/profile">Profile</Link>{' '}
            |<Link to="/logout">Logout</Link>
          </>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
