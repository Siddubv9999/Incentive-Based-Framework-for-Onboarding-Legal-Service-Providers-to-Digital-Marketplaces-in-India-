import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { gigsAPI } from "../../utils/api";
import { ordersAPI } from "../../utils/api";
import "./Checkout.scss";

function Checkout() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const [gig, setGig] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        // Prefer state.gig if available, else fetch from API
        if (state?.gig) {
          setGig(state.gig);
        } else {
          const res = await gigsAPI.getGig(id);
          setGig(res.data);
        }
      } catch (_e) {
        setGig((g) => ({ ...g, title: g?.title || "Consultation", price: g?.price ?? 0 }));
      }
    })();
  }, [id, state]);

  if (!gig) return <div className="checkout"><div className="container">No gig selected.</div></div>;

  const handleConfirm = async () => {
    try {
      await ordersAPI.createOrder({
        gigId: gig._id || gig.id,
        title: gig.title,
        price: gig.price,
        img: gig.img || gig.cover,
        sellerId: gig.userId,
      });
      navigate("/orders");
    } catch (e) {
      alert("Failed to create order");
    }
  };

  return (
    <div className="checkout">
      <div className="container">
        <h1>Confirm Consultation</h1>
        <div className="summary">
          <img
            src={gig.img || gig.cover || "/img/consultation.png"}
            alt="gig"
            onError={e => { e.target.onerror = null; e.target.src = "/img/consultation.png"; }}
            style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px" }}
          />
          <div className="info">
            <h2>{gig.title || gig.username}</h2>
            <p>{gig.shortDesc || gig.desc}</p>
            <h3>Amount Due: Rs. {gig.price ?? 0}</h3>
          </div>
        </div>
        {/* Debug: Show gig object */}
        <pre style={{ background: '#f8f8f8', padding: '10px', borderRadius: '6px', marginTop: '20px', fontSize: '12px' }}>
          {JSON.stringify(gig, null, 2)}
        </pre>
        <div className="actions">
          <button onClick={() => navigate(-1)}>Back</button>
          <button className="confirm" onClick={handleConfirm}>Confirm Cash Payment</button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
