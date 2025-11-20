import React from 'react';
import { Link } from 'react-router-dom';
import { ipoData } from './ipoData';

export default function IPOList() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">IPO List</h2>

      <div className="table table-bordered bg-white ipo-table">
        <div className="row fw-bold p-2 border-bottom">
          <div className="col">Company</div>
          <div className="col">Date</div>
          <div className="col">Issue</div>
          <div className="col">Price</div>
          <div className="col">Min</div>
          <div className="col">Lots</div>
        </div>

        {ipoData.map((i) => (
          <Link key={i.id} to={`/details/${i.id}`} className="row p-2 border-bottom text-decoration-none text-dark">
            <div className="col">{i.name}</div>
            <div className="col">{i.date}</div>
            <div className="col">{i.issue}</div>
            <div className="col">{i.price}</div>
            <div className="col">{i.min}</div>
            <div className="col">{i.lots}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}