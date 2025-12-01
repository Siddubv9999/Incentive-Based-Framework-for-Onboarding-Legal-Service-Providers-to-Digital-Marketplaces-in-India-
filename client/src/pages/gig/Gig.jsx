import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Gig.scss";

import { gigsAPI } from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { gigs as sampleGigs } from "../../data";

function Gig() {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await gigsAPI.getGig(id);
        setGig(res.data);
      } catch (e) {
        const local = sampleGigs.find((g) => String(g.id) === String(id));
        setGig(local || null);
      }
    };
    load();
  }, [id]);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  if (!gig) return <div className="gig"><div className="container"><div>Loading...</div></div></div>;

  return (
    <div className="gig">
      <div className="container">
        {/* LEFT SIDE */}
        <div className="left">
          <span className="breadcrumbs">{gig.cat || "Law"}</span>
          <h1>{gig.title || gig.username}</h1>

          {/* USER INFO */}
          <div className="user">
            <img className="pp" src={gig.pp || gig.cover || gig.img} alt="profile" />
            <span>{gig.username || gig.title}</span>
            <div className="stars">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <img key={i} src="/img/star.png" alt="star" />
                ))}
              <span>5</span>
            </div>
          </div>

          {/* IMAGE SLIDER */}
          <Slider {...settings} className="slider">
            <img src={gig.img || gig.cover} alt="Slide 1" />
            {(gig.images || []).slice(0, 2).map((u, i) => (
              <img key={i} src={u} alt={`Slide ${i + 2}`} />
            ))}
          </Slider>

          <h2>My Services</h2>
          <p>{gig.desc}</p>

          {/* ABOUT SELLER */}
          <div className="seller">
            <h2>About The Service Provider</h2>
            <div className="user">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Gopal_Subramanium.jpg/640px-Gopal_Subramanium.jpg"
                alt="seller"
              />
              <div className="info">
                <span>{gig.username || gig.title}</span>
                <div className="stars">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <img key={i} src="/img/star.png" alt="star" />
                    ))}
                  <span>5</span>
                </div>
                <button>Contact Me</button>
              </div>
            </div>

            <div className="box">
              <div className="items">
                <div className="item">
                  <span className="title">From</span>
                  <span className="desc">Delhi, India</span>
                </div>
                <div className="item">
                  <span className="title">Member since</span>
                  <span className="desc">Aug 2022</span>
                </div>
                <div className="item">
                  <span className="title">Avg. response time</span>
                  <span className="desc">4 hours</span>
                </div>
                <div className="item">
                  <span className="title">Last delivery</span>
                  <span className="desc">1 day</span>
                </div>
                <div className="item">
                  <span className="title">Languages</span>
                  <span className="desc">English</span>
                </div>
              </div>
              <hr />
              <p>{gig.longDesc || gig.desc}</p>
            </div>
          </div>

          {/* REVIEWS */}
          <div className="reviews">
            <h2>Reviews</h2>

            {/* REVIEW ITEM */}
            <div className="item">
              <div className="user">
                <img
                  className="pp"
                  src="https://t3.ftcdn.net/jpg/02/48/15/86/360_F_248158608_0ErNeAWWx6GZVDCg66jNRoPGEhHCSpaJ.jpg"
                  alt="reviewer"
                />
                <div className="info">
                  <span>Rahul Kumar</span>
                  <div className="country">
                    <span>Delhi, India</span>
                  </div>
                </div>
              </div>
              <div className="stars">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <img key={i} src="/img/star.png" alt="star" />
                  ))}
                <span>5</span>
              </div>
              <p>
                I recently had the pleasure of using his online lawyer service
                for property matters, and I must say that the experience was
                nothing short of exceptional.
              </p>
              <div className="helpful">
                <span>Helpful?</span>
                <img src="/img/like.png" alt="like" />
                <span>Yes</span>
                <img src="/img/dislike.png" alt="dislike" />
                <span>No</span>
              </div>
            </div>

            <hr />

            {/* You can keep other reviews the same way */}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="price">
            <h3>{gig.cat || "Legal"}</h3>
            <h2>Consultation fees: Rs. {gig.price}</h2>
          </div>
          <p>{gig.shortDesc || gig.desc}</p>
          <button onClick={() => navigate(`/checkout/${gig._id || gig.id}`)}>Continue</button>
        </div>
      </div>
    </div>
  );
}

export default Gig;
