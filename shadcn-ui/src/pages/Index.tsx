import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import MarketplaceCard from '@/components/MarketplaceCard';
import HotSaleCard from '@/components/HotSaleCard';
import { useLanguage } from '@/lib/language-context';

export default function Index() {
  const { t } = useLanguage();

  // Mock data - will be replaced with Supabase data
  const mockMarketplaceItems = [
    {
      title: 'iPhone 14 Pro Max 256GB',
      price: '2,500 GEL',
      location: 'Tbilisi',
      timeAgo: '2h ago',
      imageUrl: '/assets/hero-marketplace-banner.jpg',
      isVerified: true,
      isVip: true,
      saleMode: 'sell' as const,
    },
    {
      title: 'MacBook Pro M2',
      price: '3,800 GEL',
      location: 'Batumi',
      timeAgo: '5h ago',
      imageUrl: '/assets/hero-marketplace-banner_variant_1.jpg',
      isVerified: true,
      isVip: false,
      saleMode: 'sell' as const,
    },
    {
      title: 'Gaming Console PS5',
      price: '1,200 GEL',
      location: 'Kutaisi',
      timeAgo: '1d ago',
      imageUrl: '/assets/hero-marketplace-banner_variant_2.jpg',
      isVerified: false,
      isVip: false,
      saleMode: 'exchange' as const,
    },
  ];

  const mockHotSales = [
    {
      businessName: 'Pizza Palace',
      description: 'Get 50% off on all large pizzas this weekend!',
      discount: 50,
      location: 'Tbilisi Center',
      expiresIn: '2 days',
      imageUrl: '/assets/hot-sales-promo.jpg',
    },
    {
      businessName: 'Fitness Club Pro',
      description: '3 months membership for the price of 2',
      discount: 33,
      location: 'Vake, Tbilisi',
      expiresIn: '5 days',
      imageUrl: '/assets/hot-sales-promo_variant_1.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="container mx-auto px-4 py-6">
        {/* Hero Banner */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <img
            src="/assets/hero-marketplace-banner_variant_3.jpg"
            alt="TakeTake Marketplace"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
            <div className="px-8 text-white">
              <h2 className="text-4xl font-bold mb-2">{t('auth_welcome')}</h2>
              <p className="text-xl mb-4">Your Multi-Service Marketplace</p>
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                <Plus className="mr-2 h-5 w-5" />
                {t('market_post_listing')}
              </Button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder={t('common_search')}
              className="pl-10 h-12 text-lg"
            />
          </div>
          <Button variant="outline" size="lg">
            {t('common_filter')}
          </Button>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="all">{t('nav_home')}</TabsTrigger>
            <TabsTrigger value="marketplace">{t('nav_marketplace')}</TabsTrigger>
            <TabsTrigger value="hot-sales">{t('nav_hot_sales')}</TabsTrigger>
            <TabsTrigger value="transport">{t('nav_transport')}</TabsTrigger>
            <TabsTrigger value="delivery">{t('nav_delivery')}</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            {/* Hot Sales Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{t('hot_sales_title')}</h2>
                <Button variant="link" className="text-yellow-600">
                  {t('common_view_all')}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockHotSales.map((sale, index) => (
                  <HotSaleCard key={index} {...sale} />
                ))}
              </div>
            </section>

            {/* Marketplace Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{t('nav_marketplace')}</h2>
                <Button variant="link" className="text-yellow-600">
                  {t('common_view_all')}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {mockMarketplaceItems.map((item, index) => (
                  <MarketplaceCard key={index} {...item} />
                ))}
              </div>
            </section>

            {/* Transport Section */}
            <section className="bg-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{t('nav_transport')}</h2>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                  {t('transport_find_driver')}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <img src="/assets/driver-transport.jpg" alt="Driver" className="rounded-lg w-full h-48 object-cover" />
                <div className="md:col-span-2 flex flex-col justify-center">
                  <p className="text-gray-700 mb-4">
                    Need a ride? Find verified drivers in your city. Professional transport services for intercity and local trips.
                  </p>
                  <Button variant="outline">
                    {t('transport_become_driver')}
                  </Button>
                </div>
              </div>
            </section>

            {/* Delivery Section */}
            <section className="bg-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{t('nav_delivery')}</h2>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                  {t('delivery_post_order')}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 flex flex-col justify-center">
                  <p className="text-gray-700 mb-4">
                    Need to send a package? Post your delivery order and verified users will help transport your items safely.
                  </p>
                  <p className="text-sm text-gray-500">
                    {t('delivery_verification_required')}
                  </p>
                </div>
                <img src="/assets/delivery-service.jpg" alt="Delivery" className="rounded-lg w-full h-48 object-cover" />
              </div>
            </section>
          </TabsContent>

          <TabsContent value="marketplace">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mockMarketplaceItems.map((item, index) => (
                <MarketplaceCard key={index} {...item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hot-sales">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockHotSales.map((sale, index) => (
                <HotSaleCard key={index} {...sale} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="transport">
            <div className="text-center py-12">
              <img src="/assets/driver-transport_variant_1.jpg" alt="Transport" className="mx-auto rounded-lg mb-6 max-w-md" />
              <h3 className="text-2xl font-bold mb-4">{t('transport_find_driver')}</h3>
              <p className="text-gray-600 mb-6">Connect with verified drivers for your transportation needs</p>
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                {t('transport_become_driver')}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="delivery">
            <div className="text-center py-12">
              <img src="/assets/delivery-service_variant_1.jpg" alt="Delivery" className="mx-auto rounded-lg mb-6 max-w-md" />
              <h3 className="text-2xl font-bold mb-4">{t('delivery_post_order')}</h3>
              <p className="text-gray-600 mb-6">Post your delivery request and get help from verified users</p>
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                {t('delivery_post_order')}
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            {t('common_load_more')}
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="mb-2">© 2025 TakeTake. All rights reserved.</p>
          <p className="text-sm">Terms of Service | Privacy Policy | Contact Support</p>
        </div>
      </footer>
    </div>
  );
}