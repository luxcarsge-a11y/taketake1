import { MapPin, Clock, BadgeCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/language-context';
import { TranslationKey } from '@/lib/i18n';

interface MarketplaceCardProps {
  title: string;
  price: string;
  location: string;
  timeAgo: string;
  imageUrl: string;
  isVerified?: boolean;
  isVip?: boolean;
  saleMode: 'buy' | 'sell' | 'exchange' | 'gift' | 'auction';
}

export default function MarketplaceCard({
  title,
  price,
  location,
  timeAgo,
  imageUrl,
  isVerified = false,
  isVip = false,
  saleMode,
}: MarketplaceCardProps) {
  const { t } = useLanguage();

  const saleModeColors = {
    buy: 'bg-blue-100 text-blue-700',
    sell: 'bg-green-100 text-green-700',
    exchange: 'bg-purple-100 text-purple-700',
    gift: 'bg-pink-100 text-pink-700',
    auction: 'bg-orange-100 text-orange-700',
  };

  const saleModeKey = `market_${saleMode}` as TranslationKey;

  return (
    <Card className={`overflow-hidden hover:shadow-lg transition-shadow ${isVip ? 'border-2 border-yellow-400' : ''}`}>
      <div className="relative">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
        {isVip && (
          <Badge className="absolute top-2 right-2 bg-yellow-500 text-gray-900">
            {t('common_vip')}
          </Badge>
        )}
        <Badge className={`absolute top-2 left-2 ${saleModeColors[saleMode]}`}>
          {t(saleModeKey)}
        </Badge>
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">{title}</h3>
          {isVerified && (
            <BadgeCheck className="h-5 w-5 text-green-500 flex-shrink-0 ml-2" />
          )}
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-3">{price}</p>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{timeAgo}</span>
          </div>
        </div>
        <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900">
          {t('market_contact_seller')}
        </Button>
      </CardContent>
    </Card>
  );
}