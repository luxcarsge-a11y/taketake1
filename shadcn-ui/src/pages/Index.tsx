import { useLanguage } from '@/lib/language-context';
import { useAuth } from '@/lib/auth-context';
import { useListings, useHotSales } from '@/lib/hooks/useListings';
import { getTranslation, TranslationKey } from '@/lib/i18n';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import MarketplaceCard from '@/components/MarketplaceCard';
import HotSaleCard from '@/components/HotSaleCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function Index() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { listings, loading: listingsLoading } = useListings(12);
  const { hotSales, loading: hotSalesLoading } = useHotSales(6);

  const t = (key: string) => getTranslation(language, key as TranslationKey);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src="/assets/hero-marketplace-banner_variant_4.jpg"
          alt="TakeTake Marketplace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
          <div className="container mx-auto px-6">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              {t('hero_title')}
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              {t('hero_subtitle')}
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                {t('hero_explore')}
              </Button>
              <Button size="lg" variant="outline" className="!bg-white !text-gray-900 hover:!bg-gray-100">
                {t('hero_sell')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Sales Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {t('hot_sales_title')}
              </h2>
              <p className="text-gray-600">{t('hot_sales_subtitle')}</p>
            </div>
            <Button variant="outline">{t('common_view_all')}</Button>
          </div>

          {hotSalesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotSales.map((sale) => (
                <HotSaleCard
                  key={sale.id}
                  title={sale.title}
                  originalPrice={sale.price}
                  discountedPrice={
                    sale.discount_percentage
                      ? sale.price * (1 - sale.discount_percentage / 100)
                      : sale.price
                  }
                  discount={sale.discount_percentage || 0}
                  image={sale.images[0]?.image_url || '/assets/hot-sales-promo.jpg'}
                  timeLeft={t('hot_sales_time_left')}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Marketplace Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                🛍️ {t('nav_marketplace')}
              </h2>
              <p className="text-gray-600">{t('market_subtitle')}</p>
            </div>
            <Button variant="outline">{t('common_view_all')}</Button>
          </div>

          {listingsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {listings.map((listing) => (
                <MarketplaceCard
                  key={listing.id}
                  title={listing.title}
                  price={`${listing.price} ${listing.currency}`}
                  location={listing.location || t('market_location')}
                  image={listing.images[0]?.image_url || '/assets/hero-marketplace-banner_variant_5.jpg'}
                  rating={4.5}
                  reviews={0}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {t('services_title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <img
                src="/assets/driver-transport.jpg"
                alt="Driver Services"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {t('services_driver_title')}
              </h3>
              <p className="text-gray-600 mb-4">{t('services_driver_desc')}</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                {t('services_driver_cta')}
              </Button>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <img
                src="/assets/delivery-service.jpg"
                alt="Delivery Services"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {t('services_delivery_title')}
              </h3>
              <p className="text-gray-600 mb-4">{t('services_delivery_desc')}</p>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                {t('services_delivery_cta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">TakeTake</h3>
              <p className="text-gray-400">{t('footer_description')}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer_company')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>{t('footer_about')}</li>
                <li>{t('footer_contact')}</li>
                <li>{t('footer_careers')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer_support')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>{t('footer_help')}</li>
                <li>{t('footer_safety')}</li>
                <li>{t('footer_terms')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer_social')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Twitter</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 TakeTake. {t('footer_rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}