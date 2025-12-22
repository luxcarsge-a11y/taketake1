# TakeTake Multi-Service Marketplace Platform - Development Plan

## Design Guidelines

### Design References
- Facebook-style feed layout with card-based design
- Clean, modern marketplace aesthetics
- Yellow accents for VIP and premium features
- Simple, friendly interface (not aggressive)

### Color Palette
- Primary: #1A1A1A (Dark background)
- Secondary: #FFFFFF (White cards/surfaces)
- Accent: #FFD700 (Gold/Yellow - VIP highlights)
- Success: #10B981 (Green - verified badges)
- Warning: #F59E0B (Orange - pending states)
- Error: #EF4444 (Red - alerts)
- Text: #1F2937 (Dark gray), #6B7280 (Light gray)
- Border: #E5E7EB (Light borders)

### Typography
- Heading1: Inter font-weight 700 (32px)
- Heading2: Inter font-weight 600 (24px)
- Heading3: Inter font-weight 600 (18px)
- Body: Inter font-weight 400 (14px)
- Button: Inter font-weight 600 (14px)

### Key Component Styles
- Cards: White background, subtle shadow, 8px rounded corners
- Buttons: Primary (gold for VIP), Secondary (gray), rounded-md
- VIP Elements: Yellow/gold borders and badges
- Verified Badges: Green checkmark icons
- Feed: Card-based vertical layout with spacing

### Images to Generate
1. **hero-marketplace-banner.jpg** - Diverse marketplace scene with people exchanging goods and services (Style: photorealistic, bright, friendly)
2. **hot-sales-promo.jpg** - Discount vouchers and promotional deals display (Style: vibrant, commercial)
3. **driver-transport.jpg** - Professional driver with vehicle (Style: photorealistic, trustworthy)
4. **delivery-service.jpg** - Delivery person with package (Style: photorealistic, reliable)
5. **gift-coins-illustration.png** - Digital coins and gift icons (Style: 3d, colorful, playful)
6. **vip-premium-badge.png** - Gold VIP badge design (Style: 3d, luxurious)

---

## Database Schema (Session ID: e957e)

### Tables to Create:
1. **app_e957e_profiles** - Extended user profiles
2. **app_e957e_goods_listings** - Marketplace items
3. **app_e957e_hot_sales** - Business discount submissions
4. **app_e957e_drivers** - Driver registrations
5. **app_e957e_delivery_orders** - Delivery requests
6. **app_e957e_verifications** - Identity verification records
7. **app_e957e_coin_balances** - Premium Coin balances
8. **app_e957e_farm_coin_balances** - Farm Coin balances
9. **app_e957e_coin_transactions** - Transaction history
10. **app_e957e_gifts** - Gift catalog
11. **app_e957e_user_gifts** - User gift inventory
12. **app_e957e_vip_subscriptions** - VIP tier subscriptions
13. **app_e957e_notifications** - User notifications
14. **app_e957e_notification_subscriptions** - Interest subscriptions
15. **app_e957e_messages** - User-to-user messaging

### Storage Buckets:
- **goods_images** - Product photos
- **hot_sales_media** - Promotional media
- **verification_docs** - ID documents and selfies
- **gift_images** - Gift emoji designs

---

## Edge Functions to Create:

1. **app_e957e_purchase_coins** - Stripe checkout for Coin purchases
2. **app_e957e_stripe_webhook** - Handle Stripe payment confirmations
3. **app_e957e_driver_subscription** - Monthly driver subscription (10 GEL)
4. **app_e957e_activate_hot_sale** - Payment for Hot Sales activation
5. **app_e957e_convert_gift** - Convert gift to Coin with 30% commission
6. **app_e957e_send_notification** - Smart notification system
7. **app_e957e_approve_hot_sale** - Manager approval workflow

---

## Development Tasks:

### Phase 1: Foundation (Tasks 1-4)
- [x] Generate all required images
- [ ] Database schema creation with RLS policies
- [ ] Edge functions for payments and core logic
- [ ] Authentication setup with i18n (EN/RU/GE)
- [ ] Base layout with header, navigation, language switcher

### Phase 2: Core Modules (Tasks 5-9)
- [ ] Goods Marketplace (buy/sell/exchange/gift/auction)
- [ ] Hot Sales submission and approval system
- [ ] Driver registration and subscription
- [ ] Delivery order board (identity-verified only)
- [ ] Identity verification interface

### Phase 3: Economy & Social (Tasks 10-12)
- [ ] Coin purchase and Farm Coin system
- [ ] Social Gifts catalog and conversion
- [ ] VIP tiers (Bronze/Silver/Gold)

### Phase 4: Admin & Polish (Tasks 13-15)
- [ ] Smart notifications and subscriptions
- [ ] Admin/Manager dashboards
- [ ] Legal pages (Terms, Privacy Policy)
- [ ] Final testing and optimization

---

## Key Implementation Notes:

### Legal & Safety:
- NO cash withdrawal functionality
- NO escrow or money holding
- Platform is intermediary only
- Clear disclaimers on all transaction pages
- GDPR-compliant data handling

### Currency Rules:
- Coin: Purchased only, used for VIP/boosts
- Farm Coin: Earned from ads only, cannot be transferred directly
- Gifts: Bridge between Farm Coin and Coin (30% conversion fee)

### Verification:
- Required ONLY for drivers and delivery executors
- Passport/ID + selfie + phone verification
- Permanent ban for violations

### Monetization:
- Coin sales (Visa/Mastercard via Stripe)
- Driver subscriptions (10 GEL/month after first month)
- Hot Sales activation fees
- Gift conversion commissions (30%)
- Ad revenue (Farm Coin source)

### i18n:
- All text must be translatable
- Support: English (default), Russian, Georgian
- Language switcher in header
- No hardcoded strings