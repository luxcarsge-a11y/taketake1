import { Home, ShoppingBag, Flame, Car, Package, Gift, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/language-context';

export default function Navigation() {
  const { t } = useLanguage();

  const navItems = [
    { icon: Home, label: t('nav_home'), active: true },
    { icon: ShoppingBag, label: t('nav_marketplace'), active: false },
    { icon: Flame, label: t('nav_hot_sales'), active: false },
    { icon: Car, label: t('nav_transport'), active: false },
    { icon: Package, label: t('nav_delivery'), active: false },
    { icon: Gift, label: t('nav_gifts'), active: false },
    { icon: Crown, label: t('nav_vip'), active: false },
  ];

  return (
    <nav className="hidden md:block border-b bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Button
                key={index}
                variant={item.active ? 'default' : 'ghost'}
                className={`gap-2 ${
                  item.active
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}