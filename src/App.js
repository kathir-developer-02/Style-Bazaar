import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home';
import Contacts from './Components/Contacts/Contacts';
import ContextProvider from './Context/ShopContext';
import ShopCategory from './Pages/ShopCategory';
import Cart from './Pages/Cart';
import SignInSignUp from './Pages/SignInSignUp';
import mens_page from './Components/Assets/banner_img_mens.png';
import womens_page from './Components/Assets/banner_img_womens.png';
import kids_page from './Components/Assets/banner_img_kids.png'; 


function App() {
  return (
    <div className="container">
      <ContextProvider>
          <Router>
            <Navbar />
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/Mens' element={<ShopCategory banner={mens_page} category='Mens' />} />
                <Route path='/Womens' element={<ShopCategory banner={womens_page} category='Womens' />} />
                <Route path='/Kids' element={<ShopCategory banner={kids_page} category='Kids' />} />
                <Route path='/Cart' element={<Cart />} />
                <Route path='/Login' element={<SignInSignUp />} />
              </Routes>
              <Contacts />
          </Router>
      </ContextProvider>
    </div>
  );
}

export default App;
