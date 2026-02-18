import Link from 'next/link';
import { Property } from '@/data/properties';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const fundingProgress = (property.fundedAmount / property.purchasePrice) * 100;
  const statusColors = {
    scouting: 'bg-blue-100 text-blue-800',
    funding: 'bg-orange-100 text-orange-800',
    live: 'bg-green-100 text-green-800',
    sold: 'bg-gray-100 text-gray-800',
  };

  return (
    <Link href={`/property/${property.id}`}>
      <div className="pie-card">
        <div className="relative h-48 bg-gray-200">
          <img 
            src={property.imageUrl} 
            alt={property.name}
            className="w-full h-full object-cover"
          />
          <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[property.status]}`}>
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </span>
        </div>
        
        <div className="p-5">
          <h3 className="text-lg font-bold text-[#2E4057] mb-1">{property.name}</h3>
          <p className="text-gray-500 text-sm mb-3">{property.city}, {property.state}</p>
          
          <div className="flex justify-between text-sm mb-4">
            <div>
              <span className="text-gray-500">Units</span>
              <p className="font-semibold">{property.units}</p>
            </div>
            <div>
              <span className="text-gray-500">Price</span>
              <p className="font-semibold">${(property.purchasePrice / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <span className="text-gray-500">Yield</span>
              <p className="font-semibold text-green-600">{property.targetAnnualYield}%</p>
            </div>
          </div>
          
          <div className="pie-progress mb-2">
            <div className="pie-progress-bar" style={{ width: `${fundingProgress}%` }} />
          </div>
          <p className="text-xs text-gray-500">{fundingProgress.toFixed(0)}% funded</p>
        </div>
      </div>
    </Link>
  );
}