import React, { useState, useEffect} from 'react';
import './navbar.css';
import MenuIcon from '@mui/icons-material/Menu';
import YouTubeIcon from '@mui/icons-material/YouTube';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardVoiceIcon from '@mui/icons-material/KeyboardVoice';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import axios from 'axios';
import {Link, useNavigate} from 'react-router-dom';
import Login from '../Login/login';

const Navbar = ({setSideNavbarFunc, sideNavbar}) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const[userPic, setUserPic]=useState("https://cdn.vectorstock.com/i/500p/54/69/male-user-icon-vector-8865469.avif");
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const[navbarModal, setNavbarModal]=useState(false);
  const [login, setLogin]=useState(false);
  const [isLoggedIn, setIsLoggedIn]=useState(false);
 const navigate=useNavigate();

  const handleClickModal=()=>{
    setNavbarModal(prev=>!prev)
  }

  const sideNavbarFunc=()=>{
    setSideNavbarFunc(!sideNavbar)
  }

const handleProfile=()=>{
  let userId=localStorage.getItem('userId');
  navigate(`/user/${userId}`)
  setNavbarModal(false);
}

const setLoginModal=()=>{
  setLogin(false);
}

const onclickOfPopupOption=(button)=>{
  setNavbarModal(false);
  if(button==="login"){
    setLogin(true);
  }else{
    localStorage.clear();
    getLogoutFun()
    setTimeout(()=>{
      navigate('/');
      window.location.reload();

    }, 2000)
  }
}

const getLogoutFun=async()=>{
  axios.post("http://localhost;4000/auth/logout",{},{withCredentials:true}).then((res)=>{
    console.log("Logout")
  }).catch(err=>{
    console.log(err)
  })
}

useEffect(()=>{
  let userProfilePic=localStorage.getItem('userProfilePic');
  setIsLoggedIn(localStorage.getItem("userId")!==null?true:false);
  if(userProfilePic!==null){
    setUserPic(userProfilePic);
  }
},[])
  return (
    <div className="navbar">
        <div className="navbar-left">
          <div className="navbarHamberger" onClick={sideNavbarFunc}>
            <MenuIcon sx={{color:"white"}}/>
          </div>
          <Link to="/" class="navbar_youtubeImg">
            <YouTubeIcon sx={{ fontSize:"34px"}} className='navbar_youtubeImage' />
            <div className='navbar_utubeTitle'>YouTube</div>
          </Link>
        </div>  
            
        <div className="navbar-middle">
          <div className="navbar_searchBox">
            <input type="text" placeholder='Search' className="navbar_searchBoxInput"/>
            <div className="navbar_searchIconBox"><SearchIcon sx={{fontSize:"28px", color:"white"}} /></div>
          </div>  

          <div className="navbar_mike">
          <KeyboardVoiceIcon sx={{color:"white"}} />
          </div>
        </div>

        <div className='navbar-right'>
          <Link to={"/763/upload"}>
          <VideoCallIcon sx={{fontSize: "30px", cursor: "pointer", color: "white"}} />
          </Link>

          <NotificationsIcon sx={{fontSize: "30px", cursor: "pointer", color: "white"}} />
          <img onClick={handleClickModal} src={userPic} className='navbar-right-logo' alt="logo" />

        { navbarModal &&
          <div className="navbar-modal">
            {isLoggedIn &&  <div className="navbar-modal-option" onClick={handleProfile}>Profile</div>}
            {isLoggedIn && <div className="navbar-modal-option" onClick={()=>onclickOfPopupOption("logout")}>Logout</div>}
            {!isLoggedIn && <div className="navbar-modal-option" onClick={()=>onclickOfPopupOption("login")}>Login</div>}

          </div>
          }

        </div>
{login && <Login setLoginModal={setLoginModal} />}
    </div>

    
  )
}

export default Navbar