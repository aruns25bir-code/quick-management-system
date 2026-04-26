import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

function StockBadge({ status }) {
  const icon = status === 'In Stock' ? <CheckCircle size={14} /> : status === 'Low Stock' ? <AlertTriangle size={14} /> : <XCircle size={14} />;
  return <span className={`stock-badge ${status.toLowerCase().replaceAll(' ', '-')}`}>{icon}{status}</span>;
}

export default StockBadge;
