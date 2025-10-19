import React from "react";
import { FaTruck, FaBoxes, FaBullhorn, FaSeedling } from "react-icons/fa";
import "../styles/Service.css";

function Services() {
  const services = [
    { icon: <FaTruck />, title: "Doorstep Delivery", desc: "Get fresh spices delivered fast and safely." },
    { icon: <FaBoxes />, title: "Wholesale Supply", desc: "Bulk supply for hotels and retailers." },
    { icon: <FaBullhorn />, title: "Marketing & Branding", desc: "Collaborate to promote authentic spices." },
    { icon: <FaSeedling />, title: "Quality Assurance", desc: "Rigorous checks ensure freshness and purity." },
  ];

  return (
    <section className="services">
      <h2>Our Services</h2>
      <div className="service-list">
        {services.map((item, i) => (
          <div key={i} className="service">
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
