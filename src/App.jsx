import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { Outlet } from 'react-router';

const App = () => {
  return (
    <div className='font-inter'>
      <Navbar/>
      <Outlet/>
      <Footer />
    </div>
  )
}

export default App