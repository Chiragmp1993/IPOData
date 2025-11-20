import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ipoData } from './ipoData';

export default function IPODetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const ipo = ipoData.find(x => String(x.id) === String(id));
  if (!ipo) return <div className="container mt-3">IPO not found</div>;

  return (
    <div className="container mt-3">
      <button className="btn btn-link" onClick={()=>nav(-1)}>← Back</button>
      <div className="d-flex justify-content-between align-items-center bg-white p-3 shadow-sm rounded ipo-card">
        <h4 className="ipo-title">{ipo.name}</h4>
        <button className="btn btn-dark btn-mobile">Apply Now</button>
      </div>
      <div className="bg-white p-3 mt-3 rounded shadow-sm ipo-card">
        <h5>IPO Details</h5>
        <div className="row mt-2">
          <div className="col-6"><b>Issue Size:</b> {ipo.issue}</div>
          <div className="col-6"><b>Price Range:</b> {ipo.price}</div>
          <div className="col-6"><b>Min Amount:</b> {ipo.min}</div>
          <div className="col-6"><b>Lot Size:</b> {ipo.lots}</div>
          <div className="col-6"><b>Dates:</b> {ipo.date}</div>
        </div>
      </div>
      <div className="bg-white p-3 mt-3 rounded shadow-sm ipo-card">
        <h5>IPO Timeline</h5>
        <ul className="list-group mt-2">
          <li className="list-group-item">Bidding Starts</li>
          <li className="list-group-item">Bidding Ends</li>
          <li className="list-group-item">Allotment</li>
          <li className="list-group-item">Refund</li>
          <li className="list-group-item">Demat</li>
          <li className="list-group-item">Listing</li>
        </ul>
      </div>
      <button className="btn btn-dark mt-3 w-100 btn-mobile">Download</button>
    </div>
  );
}