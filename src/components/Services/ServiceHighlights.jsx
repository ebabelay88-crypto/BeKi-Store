import React from "react";
import { FaShippingFast } from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md";
import { GiReceiveMoney } from "react-icons/gi";
import "./ServiceHighlights.css";

const ServiceHighlights = () => {
  const services = [
    { id: 1, icon: <FaShippingFast />, text: "Free shipping worldwide", disc:"Get your orders delivered to any corner of the world at no extra cost." },
    { id: 2, icon: <MdSupportAgent />, text: "24/7 customer service", disc: "We’re always here to help, anytime, anywhere."},
    { id: 3, icon: <GiReceiveMoney />, text: "Money-back guarantee", disc:"Shop with confidence with our hassle-free returns."},
  ];

  return (
    <div className="service-highlights">
      {services.map((service) => (
        <div className="service" key={service.id}>
          <div className="service-icon">{service.icon}</div>
     <div className="service-list">
          <p className="service-text">{service.text}</p>
          <p className="service-disc">{service.disc}</p>
       </div> 
       </div>
      ))}
    </div>
  );
};

export default ServiceHighlights;
