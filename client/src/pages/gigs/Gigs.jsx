import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Gigs.scss";
import { gigsAPI } from "../../utils/api";
import { gigs as sampleGigs } from "../../data";
import GigCard from "../../components/gigCard/GigCard";

function Gigs() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const minRef = useRef();
  const maxRef = useRef();

  const { search } = useLocation();

  useEffect(() => {
    const fetchGigs = async () => {
      setLoading(true);
      try {
        const res = await gigsAPI.getGigs(search);
        const apiGigs = Array.isArray(res.data) ? res.data : [];
        // Fallback to local sample data if API returns empty
        setGigs(apiGigs.length > 0 ? apiGigs : sampleGigs);
      } catch (err) {
        console.error(err);
        // Network/API error fallback
        setGigs(sampleGigs);
      }
      setLoading(false);
    };
    fetchGigs();
  }, [search]);

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  const apply = () => {
    const min = minRef.current.value;
    const max = maxRef.current.value;
    console.log(min, max);
  };

  return (
    <div className="gigs">
      <div className="container">
        <span className="breadcrumbs">LegalGate &gt; Family Dispute &gt;</span>
        <h1>Top Advocates</h1>
        <div className="menu">
          <div className="left">
            <span>Budget</span>
            <input ref={minRef} type="number" placeholder="min" />
            <input ref={maxRef} type="number" placeholder="max" />
            <button onClick={apply}>Apply</button>
          </div>
          <div className="right">
            <span className="sortBy">Sort by</span>
            <span className="sortType">
              {sort === "sales" ? "Experience" : "Newest"}
            </span>
            <img src="./img/down.png" alt="" onClick={() => setOpen(!open)} />
            {open && (
              <div className="rightMenu">
                {sort === "sales" ? (
                  <span onClick={() => reSort("createdAt")}>Newest</span>
                ) : (
                  <span onClick={() => reSort("sales")}>Best Selling</span>
                )}
                <span onClick={() => reSort("sales")}>Popular</span>
              </div>
            )}
          </div>
        </div>
        <div className="cards">
          {loading ? (
            <div>Loading...</div>
          ) : (
            gigs.map((gig) => (
              <GigCard key={gig._id} item={gig} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Gigs;
