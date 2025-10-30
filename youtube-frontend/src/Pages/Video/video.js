import React, { useState, useEffect } from "react";
import "./video.css";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbDownAltOutlinedIcon from "@mui/icons-material/ThumbDownAltOutlined";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";

const Video = () => {
  const [message, setMessage] = useState("");
  const [data, setData] = useState(null);
  const [videoUrl, setVideoURL] = useState("");
  const { id } = useParams();
  const [comments, setComments] = useState([]);

  const fetchVideoById = async () => {
    await axios
      .get(`http://localhost:4000/api/getVideoById/${id}`)
      .then((response) => {
        console.log(response.data.video);
        setData(response.data.video);
        setVideoURL(response?.data?.video?.videoLink);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getCommentByVideoId = async () => {
    await axios
      .get(`http://localhost:4000/commentApi/comment/${id}`)
      .then((response) => {
        console.log(response.data.comments);
        setComments(response.data.comments);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    fetchVideoById();
    getCommentByVideoId();
  }, []);

  const handleComment=async()=>{
    const body={
      "message":message,
      "video":id
    }
    await axios.post('http://localhost:4000/commentApi/comment',body,{withCredentials:true}).then((resp)=>{
      console.log(resp);
      const newComment=resp.data.comment;
      setComments([newComment,...comments])
      setMessage("")
    }).catch(err=>{
      toast.error("Please Login first to comment")
    })
  }
  return (
    <div className="video">
      <div className="videoPostSection">
        <div className="video_youtube">
          {data && (
            <video
              width="400"
              controls
              autoPlay
              className="video_youtube_video"
            >
              <source src={videoUrl} type="video/mp4" />
              <source src={videoUrl} type="video/webm" />
              Your browser does not support the video tag
            </video>
          )}
        </div>

        <div className="video_youtubeAbout">
          <div className="video_uTubeTitle">{data?.title}</div>
          <div className="youtube_video_ProfileBlock">
            <div className="youtube_video_ProfileBlock_left">
              <Link
              
                to={`/user/${data?.user?._id}`}
                className="youtube_video_ProfileBlock_left_img"
              >
                <img
                  src={data?.user?.profilePic}
                  alt=""
                  className="youtube_video_ProfileBlock_left_image"
                />
              </Link>
              <div className="youtubeVideo_subsView">
                <div className="youtubePostProfileName">
                  {data?.user?.channelName}
                </div>
                <div className="youtubePostProfileSubs">
                  {data?.user?.createdAt.slice(0, 10)}
                </div>
              </div>

              <div className="subscribebuttonYoutube">Subscribe</div>
            </div>

            <div className="youtube_video_likeBlock">
              <div className="youtube_video_likeBlock_Like">
                <ThumbUpOutlinedIcon />
                <div className="youtube_video_likeBlock_NoOfLikes">
                  {data?.like}
                </div>
              </div>
              <div className="youtubeVideoDivider"></div>
              <div className="youtube_video_likeBlock_Like">
                <ThumbDownAltOutlinedIcon />
              </div>
            </div>
          </div>

          <div className="youtube_video_About">
            <div>{data?.createdAt.slice(0, 10)}</div>
            <div>{data?.description}</div>
          </div>

          <div className="youtubeCommentSection">
            <div className="youtubeCommentSectionTitle">{comments.length} Comments</div>
            <div className="youtubeSelfComment">
              <img
                src="data:image/jpeg;base64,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"
                alt=""
                className="video_youtubeSelfCommentProfile"
              />
              <div className="addAComment">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                  }}
                  className="addACommentInput"
                  placeholder="Add a comment"
                />
                <div className="cancelSubmitComment">
                  <div className="cancelComment">Cancel</div>
                  <div className="cancelComment" onClick={handleComment}>Comment</div>
                </div> 
              </div>
            </div>

            <div className="youtubeOthersComments">
              {comments.map((item, index) => {
                return (
                  <div className="youtubeSelfComment">
                    <img
                      src={item?.user?.profilePic}
                      alt=""
                      className="video_youtubeSelfCommentProfile"
                    />
                    <div className="others_commentSection">
                      <div className="others_commentSectionHeader">
                        <div className="channelName_comment">{item?.user?.channelName}</div>
                        <div className="commentTimingOthers">{item?.createdAt.slice(0,10)}</div>
                      </div>

                      <div className="otherCommentSectionComment">
                          {item?.message}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="videoSuggestions">
        <div className="videoSuggestionsBlock">
          <div className="video_suggestion_thumbnail">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ99U189gADQFTU5ABFzJtNs8gEeBIrcgHvQ&s"
              className="video_suggestion_thumbnail_img"
              alt=""
            />
          </div>
          <div className="video_suggestions_About">
            <div className="video_suggestions_About_title">
              This is video suggestions about title
            </div>
            <div className="video_suggestions_About_Profile">Cricket T20</div>
            <div className="video_suggestions_About_Profile">
              136K views - 1 - day ago
            </div>
          </div>
        </div>
        <div className="videoSuggestionsBlock">
          <div className="video_suggestion_thumbnail">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ99U189gADQFTU5ABFzJtNs8gEeBIrcgHvQ&s"
              className="video_suggestion_thumbnail_img"
              alt=""
            />
          </div>
          <div className="video_suggestions_About">
            <div className="video_suggestions_About_title">
              This is video suggestions about title
            </div>
            <div className="video_suggestions_About_Profile">Cricket T20</div>
            <div className="video_suggestions_About_Profile">
              136K views - 1 - day ago
            </div>
          </div>
        </div>

        <div className="videoSuggestionsBlock">
          <div className="video_suggestion_thumbnail">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ99U189gADQFTU5ABFzJtNs8gEeBIrcgHvQ&s"
              className="video_suggestion_thumbnail_img"
              alt=""
            />
          </div>
          <div className="video_suggestions_About">
            <div className="video_suggestions_About_title">
              This is video suggestions about title
            </div>
            <div className="video_suggestions_About_Profile">Cricket T20</div>
            <div className="video_suggestions_About_Profile">
              136K views - 1 - day ago
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Video;
