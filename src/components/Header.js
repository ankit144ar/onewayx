import React,{useState} from 'react';
import Popup from './Popup';
import Logo from '../assests/images/logo.svg';

function Header() {
    const [showPopup, setShowPopup] = useState(false);
    const togglePopup = () => {
        setShowPopup(!showPopup);
        localStorage.setItem('popupOpened', 'true');
      };

  return (
    <header>
      <div>
        <img src={Logo} alt="Logo" />
        <button onClick={togglePopup}>Open Popup</button>
      </div>
      {showPopup && <Popup onClose={() => setShowPopup(false)} />}
    </header>
  )
}

export default Header
