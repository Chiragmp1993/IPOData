import { useNavigate } from 'react-router-dom';
import { ipoData } from './ipoData';

export default function ListPage() {
  const nav = useNavigate();
  return (
    <div className='container mt-5'>
      <h3 className='mb-4'>IPO List</h3>
      <div className='card card-ipo'>
        <table className='table'>
          <thead>
            <tr>
              <th>Company</th>
              <th>Issue size</th>
              <th>Price range</th>
              <th>Min invest/qty</th>
            </tr>
          </thead>
          <tbody>
            {ipoData.map(x => (
              <tr
                key={x.id}
                className='ipo-row'
                style={{ cursor: 'pointer' }}
                onClick={() => nav(`/details/${x.id}`)}>
                <td><img src={x.logo} width='35' className='me-2' alt={x.name} /> {x.name}</td>
                <td>{x.issue}</td>
                <td>{x.price}</td>
                <td>{x.min}<br />{x.lots}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}