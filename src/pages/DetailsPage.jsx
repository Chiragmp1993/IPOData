import { useParams } from 'react-router-dom';
import { ipoData } from './ipoData';
import jsPDF from "jspdf";

export default function DetailsPage() {
  const { id } = useParams();
  const ipo = ipoData.find(x => x.id === Number(id));

  const downloadPdf = () => {
    if (!ipo) return;
    const doc = new jsPDF();
    doc.text(`IPO Details for ${ipo.name}`, 10, 10);
    doc.text(`Company: ${ipo.name}`, 10, 20);
    doc.text(`Description: ${ipo.description}`, 10, 30);
    doc.text(`Issue: ${ipo.issue}`, 10, 40);
    doc.text(`Price: ${ipo.price}`, 10, 50);
    doc.text(`Min: ${ipo.min}`, 10, 60);
    doc.text(`Lots: ${ipo.lots}`, 10, 70);
    doc.save(`IPO_${ipo.name}_Details.pdf`);
  };

  if (!ipo) return <div className="container mt-5">IPO not found</div>;

  return (
    <div className='container mt-4'>
      <a href='/' className='btn btn-light mb-3'>⬅ Back</a>
      <div className='d-flex justify-content-between align-items-center'>
        <div className='d-flex align-items-center gap-3'>
          <img src={ipo.logo} className='rounded-circle' alt={ipo.name} />
          <div>
            <h4>{ipo.name}</h4>
            <p className='text-muted'>{ipo.description}</p>
          </div>
        </div>
        <button className='apply-btn'>Apply now</button>
      </div>
      <div className='ipo-details-card mt-4'>
        <h5 className='mb-3'>IPO Details</h5>
        <div className='row'>
          <div className='col-md-3'><strong>Issue size</strong><br />{ipo.issue}</div>
          <div className='col-md-3'><strong>Price range</strong><br />{ipo.price}</div>
          <div className='col-md-3'><strong>Minimum amount</strong><br />{ipo.min}</div>
          <div className='col-md-3'><strong>Lot size</strong><br />{ipo.lots}</div>
        </div>
        <button className='download-btn mt-4' onClick={downloadPdf}>Download PDF</button>
      </div>
      <div className='ipo-details-card mt-4'>
        <h5 className='mb-3'>IPO Timeline</h5>
        <div className='timeline'>
          {['Bidding starts', 'Bidding ends', 'Allotment', 'Refund', 'Demat', 'Listing'].map(x => (
            <div className='step' key={x}>
              <div className='circle'>✓</div>
              <small>{x}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}