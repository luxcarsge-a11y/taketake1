import { MapPin, Clock, Percent } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/lib/language-context';

interface HotSaleCardProps {
  businessName: string;
  description: string;
  discount: number;
  location: string;
  expiresIn: string;
  imageUrl: string;
}

export default function HotSaleCard({
  businessName,
  description,
  discount,
  location,
  expiresIn,
  imageUrl,
}: HotSaleCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border-2 border-orange-400">
      <div className="relative">
        <img src={imageUrl} alt={businessName} className="w-full h-48 object-cover" />
        <Badge className="absolute top-2 right-2 bg-orange-500 text-white text-lg px-3 py-1">
          <Percent className="h-4 w-4 inline mr-1" />
          {discount}% {t('hot_sales_discount')}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-xl text-gray-900 mb-2">{businessName}</h3>
        <p className="text-gray-700 mb-3 line-clamp-2">{description}</p>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1 text-orange-600 font-semibold">
            <Clock className="h-4 w-4" />
            <span>{t('hot_sales_expires')}: {expiresIn}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}