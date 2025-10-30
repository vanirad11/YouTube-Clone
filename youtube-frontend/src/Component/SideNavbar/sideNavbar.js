import React from 'react'
import './sideNavbar.css';
import HomeIcon from '@mui/icons-material/Home';
import VideocamIcon from '@mui/icons-material/Videocam';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import RecentActorsIcon from '@mui/icons-material/RecentActors';
import HistoryIcon from '@mui/icons-material/History';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import SmartDisplayOutlinedIcon from '@mui/icons-material/SmartDisplayOutlined';
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ContentCutIcon from '@mui/icons-material/ContentCut';

const SideNavbar = ({sideNavbar}) => {
  return (
    <div className={sideNavbar?"home-sideNavbar": "homeSideNavbarHide"}>
        <div className="home_sideNavbarTop">
            <div className={`home_sideNavbarTopOption`}>
                <HomeIcon />
                <div className="home_sideNavbarTopOptionTitle">Home</div>
            </div>

            <div className={`home_sideNavbarTopOption`}>
                <VideocamIcon />
                <div className="home_sideNavbarTopOptionTitle">Shorts</div>
            </div>

            <div className={`home_sideNavbarTopOption`}>
                <SubscriptionsIcon />
                <div className="home_sideNavbarTopOptionTitle">Subscription</div>
            </div>
        </div>

        <div className="home_sideNavbarMiddle">
        <div className={`home_sideNavbarTopOption`}>
        <div className="home_sideNavbarTopOptionTitle">You</div>
                <ChevronRightIcon />
            </div>

        <div className={`home_sideNavbarTopOption`}>
                <RecentActorsIcon />
                <div className="home_sideNavbarTopOptionTitle">Your Channel</div>
        </div>

        <div className={`home_sideNavbarTopOption`}>
                <HistoryIcon />
                <div className="home_sideNavbarTopOptionTitle">History</div>
        </div>
        <div className={`home_sideNavbarTopOption`}>
                <PlaylistAddIcon />
                <div className="home_sideNavbarTopOptionTitle">Playlists</div>
        </div>

        <div className={`home_sideNavbarTopOption`}>
                <SmartDisplayOutlinedIcon />
                <div className="home_sideNavbarTopOptionTitle">Your Videos</div>
        </div>
        <div className={`home_sideNavbarTopOption`}>
                <WatchLaterOutlinedIcon />
                <div className="home_sideNavbarTopOptionTitle">Watch Later</div>
        </div>

        <div className={`home_sideNavbarTopOption`}>
                <ThumbUpAltOutlinedIcon />
                <div className="home_sideNavbarTopOptionTitle">Liked Videos</div>
        </div>

        <div className={`home_sideNavbarTopOption`}>
                <ContentCutIcon />
                <div className="home_sideNavbarTopOptionTitle">Your clips</div>
        </div>
        </div>

        <div className="home_sideNavbarMiddle">
        <div className="home_sideNavbarTopOption">
                <div className="home_sideNavbarTopOptionTitleHeader">Subscription</div>
        </div>

        <div className="home_sideNavbarTopOption">
                <img src="https://akm-img-a-in.tosshub.com/aajtak/resource/img/aajtak-logo-153X116-v2.png" alt="" className="home_sideNavbar_ImgLogo" />
                <div className="home_sideNavbarTopOptionTitle">Aaj Tak</div>
        </div>

        <div className="home_sideNavbarTopOption">
                <img src="https://static.thelallantop.com/images/post/1695637095493_lallantop-logo_(1).webp?width=120" alt="" className="home_sideNavbar_ImgLogo" />
                <div className="home_sideNavbarTopOptionTitle">The LallanTop</div>
        </div>

        <div className="home_sideNavbarTopOption">
                <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w…yLjgsMzkuOSw4My41LDMzLjZ6Ii8+CjwvZz4KPC9zdmc+Cg==" alt="" className="home_sideNavbar_ImgLogo" />
                <div className="home_sideNavbarTopOptionTitle">NDTV India</div>
        </div>
        </div>
     

    </div>

  )
}

export default SideNavbar
