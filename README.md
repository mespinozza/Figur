# Figur - Smart Tax Tracking for Creators & Freelancers

A React Native mobile app designed to help U.S. creators, freelancers, and small businesses track income/expenses, auto-categorize transactions, and stay tax-ready.

## 🎯 MVP Features

### ✅ Implemented
- **Complete Onboarding Flow**
  - Welcome screen with app overview
  - Jurisdiction selection (U.S. states)
  - Account connection placeholders (Stripe, PayPal, Plaid, etc.)
  - Preferences setup (notifications, auto-categorization)

- **Home Dashboard**
  - Monthly income snapshot
  - Tax set-aside calculations
  - Expense tracking
  - Next tax deadline countdown
  - Recent transaction alerts with tax suggestions
  - Quick action buttons

- **Transaction Management**
  - Unified transaction feed
  - Smart categorization flow
  - Income vs expense filtering
  - Review workflow for uncategorized items
  - Mock data with realistic scenarios

- **Tax Calendar**
  - Upcoming deadlines view
  - Monthly calendar view
  - Federal and state tax events
  - Countdown timers and urgency indicators
  - Detailed event information

- **Reports & Exports**
  - Income vs expense breakdown
  - Tax liability calculations
  - Category-wise spending analysis
  - Export options (CSV, PDF, TurboTax integration)
  - Visual progress bars and charts

- **Subscription Management**
  - Free vs Pro feature comparison
  - Monthly/yearly plan options
  - Feature unlock previews
  - Testimonials and social proof

- **Settings & Preferences**
  - Account management
  - Notification controls
  - Privacy and security options
  - Support and help resources

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack & Bottom Tabs)
- **Icons**: Expo Vector Icons
- **Styling**: React Native StyleSheet with custom design system
- **Gradients**: Expo Linear Gradient

## 🚀 Getting Started

### Prerequisites
- Node.js (14 or higher)
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android testing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd figur-mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on device/simulator:
```bash
npm run ios    # iOS simulator
npm run android # Android emulator
npm run web    # Web browser
```

## 📱 App Structure

```
figur-mobile/
├── App.js                 # Main app component with navigation
├── src/
│   ├── navigation/
│   │   └── OnboardingNavigator.js
│   ├── screens/
│   │   ├── onboarding/
│   │   │   ├── WelcomeScreen.js
│   │   │   ├── JurisdictionScreen.js
│   │   │   ├── ConnectAccountsScreen.js
│   │   │   └── SetupPreferencesScreen.js
│   │   ├── HomeScreen.js
│   │   ├── TransactionsScreen.js
│   │   ├── TaxCalendarScreen.js
│   │   ├── ReportsScreen.js
│   │   ├── SubscriptionScreen.js
│   │   └── SettingsScreen.js
│   └── styles/
│       └── globalStyles.js
└── assets/
```

## 🎨 Design System

The app uses a consistent design system with:
- **Colors**: Primary indigo theme with semantic color tokens
- **Typography**: Hierarchical text styles (H1-H3, body, captions)
- **Spacing**: 8px base unit system (xs, sm, md, lg, xl, xxl)
- **Components**: Reusable button styles, cards, and layouts

## 🔧 Current State (MVP)

This is a **functional MVP** with placeholder data and mock integrations. Key areas for future development:

### 🚧 Placeholder Features
- **Account Connections**: UI ready, actual API integrations needed
- **Data Sync**: Mock data, real backend integration required
- **Payment Processing**: Subscription UI complete, payment gateway needed
- **Push Notifications**: Settings ready, notification service needed
- **Export Functions**: UI complete, actual export logic needed

### 📊 Mock Data
- Sample transactions across different categories
- Realistic tax calendar events
- Income/expense breakdowns
- User preference examples

## 🔮 Next Steps for Production

1. **Backend Integration**
   - User authentication & accounts
   - Real-time data sync with financial providers
   - Tax calculation engine
   - Cloud storage and backup

2. **API Integrations**
   - Plaid for bank connections
   - Stripe/PayPal APIs
   - Platform APIs (Shopify, Etsy, etc.)
   - Tax service integrations

3. **Enhanced Features**
   - Machine learning for categorization
   - Receipt scanning (OCR)
   - Multi-currency support
   - Team/agency features

4. **Infrastructure**
   - Push notification service
   - Analytics and crash reporting
   - CI/CD pipeline
   - App store deployment

## 📄 License

This project is a demo/prototype. Please ensure compliance with financial data regulations (PCI DSS, SOX, etc.) before handling real user data.

## 🤝 Contributing

This is currently a prototype. For production development, please follow standard React Native development practices and ensure all financial calculations are thoroughly tested and audited.
