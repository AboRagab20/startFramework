import React, { useState } from "react";
import poert1 from "../../assets/images/poert1.png";
import port2 from "../../assets/images/port2.png";
import port3 from "../../assets/images/port3.png";

export default function Portfolio() {

  const [card, setCard] = useState(null);

  const images = [poert1, port2, port3, poert1, port2, port3];

  return (
    <>
      <div className="container">
        <div className="row g-5 py-5">

          {images.map((img, index) => (
            <div className="col-md-4" key={index}>
              <div
                className="card rounded-3 overflow-hidden position-relative"
                onClick={() => setCard(img)}
                style={{ cursor: "pointer" }}
              >
                <img className="w-100 rounded-3" src={img} alt="photo" />
                <div className="layer position-absolute start-0 top-0 w-100 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
      
      {card && (
        <div
          className="position-fixed start-0 top-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            zIndex: 999
          }}
          onClick={() => setCard(null)}
        >
          <img
            src={card}
            alt="modal"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "80%", maxHeight: "80%" }}
          />
        </div>
      )}
    </>
  );
}
