// src/app/screens/CommunityEngagement.tsx

import { useState, useMemo, useCallback } from 'react';
import {
    ArrowLeft,
    Search,
    Filter,
    Heart,
    MessageCircle,
    Share2,
    Play,
    ChevronRight,
    Star,
    TrendingUp,
    Users,
    Award,
    Sparkles,
    MapPin,
    Wheat,
    Calendar,
    IndianRupee,
    ThumbsUp,
    BookOpen,
    Video,
    Mic,
    ChevronDown,
    ChevronUp,
    X,
    Plus,
    Clock,
    CheckCircle,
    Bookmark,
    Eye,
    Lock,
    Crown,
    Zap,
    Shield,
    Gift,
    Phone,
    Bell,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { useLanguage } from '../../context/LanguageContext';
import { useUser } from '../../context/UserContext';

// ─── Translations ───────────────────────────────────────────────
const translations = {
    communityStories: { en: 'Community Stories', hi: 'समुदाय की कहानियां', mr: 'समुदायाच्या कथा' },
    successStories: { en: 'Success Stories', hi: 'सफलता की कहानियां', mr: 'यशोगाथा' },
    farmerExperiences: { en: 'Farmer Experiences', hi: 'किसानों के अनुभव', mr: 'शेतकऱ्यांचे अनुभव' },
    searchPlaceholder: {
        en: 'Search stories, schemes, crops...',
        hi: 'कहानियां, योजनाएं, फसलें खोजें...',
        mr: 'कथा, योजना, पिके शोधा...'
    },
    happyFarmers: { en: 'Happy Farmers', hi: 'खुश किसान', mr: 'आनंदी शेतकरी' },
    successRate: { en: 'Success Rate', hi: 'सफलता दर', mr: 'यश दर' },
    schemesAvailed: { en: 'Schemes Availed', hi: 'योजनाएं लाभान्वित', mr: 'योजना लाभ' },
    totalBenefits: { en: 'Total Benefits', hi: 'कुल लाभ', mr: 'एकूण लाभ' },
    allStories: { en: 'All Stories', hi: 'सभी कहानियां', mr: 'सर्व कथा' },
    recommended: { en: 'For You', hi: 'आपके लिए', mr: 'तुमच्यासाठी' },
    trending: { en: 'Trending', hi: 'ट्रेंडि��ग', mr: 'ट्रेंडिंग' },
    recent: { en: 'Recent', hi: 'हाल की', mr: 'अलीकडील' },
    readMore: { en: 'Read More', hi: 'और पढ़ें', mr: 'अधिक वाचा' },
    readFull: { en: 'Read Full Story', hi: 'पूरी कहानी पढ़ें', mr: 'संपूर्ण कथा वाचा' },
    viewDetails: { en: 'View Details', hi: 'विवरण देखें', mr: 'तपशील पहा' },
    likes: { en: 'Likes', hi: 'पसंद', mr: 'आवडले' },
    comments: { en: 'Comments', hi: 'टिप्पणियां', mr: 'प्रतिक्रिया' },
    shares: { en: 'Shares', hi: 'शेयर', mr: 'शेअर' },
    views: { en: 'Views', hi: 'व्यूज', mr: 'दृश्ये' },
    verified: { en: 'Verified', hi: 'सत्यापित', mr: 'सत्यापित' },
    benefitReceived: { en: 'Benefit Received', hi: 'प्राप्त लाभ', mr: 'मिळालेला लाभ' },
    incomeIncrease: { en: 'Income Increase', hi: 'आय में वृद्धि', mr: 'उत्पन्न वाढ' },
    yieldImprovement: { en: 'Yield Improvement', hi: 'उपज में सुधार', mr: 'उत्पादन सुधारणा' },
    costSaving: { en: 'Cost Saving', hi: 'लागत बचत', mr: 'खर्च बचत' },
    featuredStories: { en: 'Featured Stories', hi: 'विशेष कहानियां', mr: 'विशेष कथा' },
    recommendedForYou: { en: 'Recommended For You', hi: 'आपके लिए अनुशंसित', mr: 'तुमच्यासाठी शिफारस' },
    similarFarmers: { en: 'From Similar Farmers', hi: 'समान किसानों से', mr: 'समान शेतकऱ्यांकडून' },
    caseStudies: { en: 'Case Studies', hi: 'केस स्टडी', mr: 'केस स्टडी' },
    videoTestimonials: { en: 'Video Testimonials', hi: 'वीडियो प्रशंसापत्र', mr: 'व्हिडिओ साक्षांश' },
    schemeBenefits: { en: 'Scheme Benefits', hi: 'योजना लाभ', mr: 'योजना फायदे' },
    shareYourStory: { en: 'Share Your Story', hi: 'अपनी कहानी साझा करें', mr: 'तुमची कथा शेअर करा' },
    applyNow: { en: 'Apply Now', hi: 'अभी आवेदन करें', mr: 'आता अर्ज करा' },
    learnMore: { en: 'Learn More', hi: 'और जानें', mr: 'अधिक जाणून घ्या' },
    watchVideo: { en: 'Watch Video', hi: 'वीडियो देखें', mr: 'व्हिडिओ पहा' },
    save: { en: 'Save', hi: 'सेव करें', mr: 'सेव्ह करा' },
    saved: { en: 'Saved', hi: 'सेव हुआ', mr: 'सेव्ह केले' },
    daysAgo: { en: 'days ago', hi: 'दिन पहले', mr: 'दिवसांपूर्वी' },
    weeksAgo: { en: 'weeks ago', hi: 'सप्ताह पहले', mr: 'आठवड्यांपूर्वी' },
    monthsAgo: { en: 'months ago', hi: 'महीने पहले', mr: 'महिन्यांपूर्वी' },
    basedOnProfile: {
        en: 'Stories matching your profile',
        hi: 'आपकी प्रोफ़ाइल से मेल खाती कहानियां',
        mr: 'तुमच्या प्रोफाइलशी जुळणाऱ्या कथा'
    },
    helplineInfo: {
        en: 'Need help? Call: 1800-180-1551',
        hi: 'मदद चाहिए? कॉल करें: 1800-180-1551',
        mr: 'मदत हवी? कॉल करा: 1800-180-1551'
    },
    noStoriesFound: { en: 'No stories found', hi: 'कोई कहानी नहीं मिली', mr: 'कोणतीही कथा सापडली नाही' },
    tryDifferentFilters: {
        en: 'Try different filters to find stories',
        hi: 'कहानियां खोजने के लिए अलग फिल्टर आज़माएं',
        mr: 'कथा शोधण्यासाठी वेगळे फिल्टर वापरा'
    },
    tellYourStory: { en: 'Tell Your Story', hi: 'अपनी कहानी बताएं', mr: 'तुमची कथा सांगा' },
    inspireOthers: {
        en: 'Inspire other farmers with your experience',
        hi: 'अपने अनुभव से अन्य किसानों को प्रेरित करें',
        mr: 'तुमच्या अनुभवाने इतर शेतकऱ्यांना प्रेरित करा'
    },
    comingSoon: { en: 'Coming Soon', hi: 'जल्द आ रहा है', mr: 'लवकरच येत आहे' },
    featureInDevelopment: {
        en: 'This feature is under development',
        hi: 'यह फीचर विकास के अधीन है',
        mr: 'हे वैशिष्ट्य विकासाधीन आहे'
    },
    filterStories: { en: 'Filter Stories', hi: 'कहानियां फ़िल्टर करें', mr: 'कथा फिल्टर करा' },
    cropType: { en: 'Crop Type', hi: 'फसल प्रकार', mr: 'पीक प्रकार' },
    landSize: { en: 'Land Size', hi: 'भूमि आकार', mr: 'जमीन क्षेत्र' },
    scheme: { en: 'Scheme', hi: 'योजना', mr: 'योजना' },
    region: { en: 'Region', hi: 'क्षेत्र', mr: 'प्रदेश' },
    applyFilters: { en: 'Apply Filters', hi: 'फ़िल्टर लागू करें', mr: 'फिल्टर लागू करा' },
    clearAll: { en: 'Clear All', hi: 'सब हटाएं', mr: 'सर्व काढा' },
    schemeInfoPlaceholder: {
        en: 'Scheme details will be updated soon',
        hi: 'योजना विवरण जल्द ही अपडेट होगा',
        mr: 'योजना तपशील लवकरच अपडेट होईल'
    },

    // ── Subscription translations ──
    premium: { en: 'Premium', hi: 'प्रीमियम', mr: 'प्रीमियम' },
    premiumMember: { en: 'Premium Member', hi: 'प्रीमियम सदस्य', mr: 'प्रीमियम सदस्य' },
    unlockPremium: { en: 'Unlock Premium', hi: 'प्रीमियम अनलॉक करें', mr: 'प्रीमियम अनलॉक करा' },
    premiumStories: { en: 'Premium Stories', hi: 'प्रीमियम कहानियां', mr: 'प्रीमियम कथा' },
    exclusiveContent: { en: 'Exclusive Content', hi: 'विशेष सामग्री', mr: 'विशेष सामग्री' },
    subscribeToPremium: {
        en: 'Subscribe to Premium',
        hi: 'प्रीमियम सदस्यता लें',
        mr: 'प्रीमियम सदस्यता घ्या'
    },
    choosePlan: { en: 'Choose Your Plan', hi: 'अपना प्लान चुनें', mr: 'तुमचा प्लान निवडा' },
    monthly: { en: 'Monthly', hi: 'मासिक', mr: 'मासिक' },
    quarterly: { en: 'Quarterly', hi: 'त्रैमासिक', mr: 'तिमाही' },
    yearly: { en: 'Yearly', hi: 'वार्षिक', mr: 'वार्षिक' },
    popular: { en: 'Most Popular', hi: 'सबसे लोकप्रिय', mr: 'सर्वात लोकप्रिय' },
    bestValue: { en: 'Best Value', hi: 'सर्वोत्तम मूल्य', mr: 'सर्वोत्��म किंमत' },
    perMonth: { en: '/month', hi: '/माह', mr: '/महिना' },
    perQuarter: { en: '/quarter', hi: '/तिमाही', mr: '/तिमाही' },
    perYear: { en: '/year', hi: '/वर्ष', mr: '/वर्ष' },
    savePercent: { en: 'Save', hi: 'बचाएं', mr: 'बचत' },
    startFreeTrial: { en: 'Start 7-Day Free Trial', hi: '7-दिन मुफ्त ट्रायल शुरू करें', mr: '7-दिवस मोफत ट्रायल सुरू करा' },
    cancelAnytime: { en: 'Cancel anytime', hi: 'कभी भी रद्द करें', mr: 'कधीही रद्द करा' },
    premiumFeatures: { en: 'Premium Features', hi: 'प्रीमियम सुविधाएं', mr: 'प्रीमियम वैशिष्ट्ये' },
    expertConsultation: { en: 'Expert Consultation', hi: 'विशेषज्ञ परामर्श', mr: 'तज्ञ सल्लामसलत' },
    prioritySupport: { en: 'Priority Support', hi: 'प्राथमिकता सहायता', mr: 'प्राधान्य मदत' },
    detailedAnalytics: { en: 'Detailed Analytics', hi: 'विस्तृत विश्लेषण', mr: 'तपशीलवार विश्लेषण' },
    exclusiveWebinars: { en: 'Exclusive Webinars', hi: 'विशेष वेबिनार', mr: 'विशेष वेबिनार' },
    personalizedAdvice: { en: 'Personalized Advice', hi: 'व्यक्तिगत सलाह', mr: 'वैयक्तिक सल्ला' },
    directExpertChat: { en: 'Direct Expert Chat', hi: 'सीधी विशेषज्ञ चैट', mr: 'थेट तज्ञ चॅट' },
    downloadReports: { en: 'Download Reports', hi: 'रिपोर्ट डाउनलोड', mr: 'अहवाल डाउनलोड' },
    adFreeExperience: { en: 'Ad-Free Experience', hi: 'विज्ञापन मुक्त अनुभव', mr: 'जाहिरात मुक्त अनुभव' },
    marketPriceAlerts: { en: 'Market Price Alerts', hi: 'बाजार मूल्य अलर्ट', mr: 'बाजार भाव सूचना' },
    weatherForecast: { en: 'Weather Forecast', hi: 'मौसम पूर्वानुमान', mr: 'हवामान अंदाज' },
    cropAdvisory: { en: 'Crop Advisory', hi: 'फसल सलाहकार', mr: 'पीक सल्लागार' },
    govSchemeAlerts: { en: 'Govt Scheme Alerts', hi: 'सरकारी योजना अलर्ट', mr: 'सरकारी योजना सूचना' },
    premiumBadge: { en: 'Premium Badge', hi: 'प्रीमियम बैज', mr: 'प्रीमियम बॅज' },
    communityLeader: { en: 'Community Leader', hi: 'समुदाय नेता', mr: 'समुदाय नेता' },
    freeForever: { en: 'Free Forever', hi: 'हमेशा मुफ्त', mr: 'कायम मोफत' },
    basicAccess: { en: 'Basic Access', hi: 'बेसिक एक्सेस', mr: 'बेसिक ॲक्सेस' },
    fullAccess: { en: 'Full Access', hi: 'पूर्ण एक्सेस', mr: 'पूर्ण ॲक्सेस' },
    currentPlan: { en: 'Current Plan', hi: 'वर्तमान प्लान', mr: 'सध्याचा प्लान' },
    upgrade: { en: 'Upgrade', hi: 'अपग्रेड करें', mr: 'अपग्रेड करा' },
    subscribedUsers: { en: 'subscribers', hi: 'सदस्य', mr: 'सदस्य' },
    trustedBy: { en: 'Trusted by', hi: 'विश्वसनीय', mr: 'विश्वासार्ह' },
    lockedContent: { en: 'Premium Content', hi: 'प्रीमियम सामग्री', mr: 'प्रीमियम सामग्री' },
    unlockToRead: { en: 'Unlock to read full story', hi: 'पूरी कहानी पढ़ने के लिए अनलॉक करें', mr: 'संपूर्ण कथा वाचण्यासाठी अनलॉक करा' },
    whyPremium: { en: 'Why Premium?', hi: 'प्रीमियम क्यों?', mr: 'प्रीमियम का?' },
    restoreSubscription: { en: 'Restore Purchase', hi: 'खरीदारी पुनर्स्थापित करें', mr: 'खरेदी पुनर्संचयित करा' },
};

// ─── Story interface ────────────────────────────────────────────
interface SuccessStory {
    id: string;
    farmerName: string;
    farmerNameHi: string;
    farmerNameMr: string;
    farmerImage?: string;
    location: string;
    locationHi: string;
    locationMr: string;
    state: string;
    cropType: string;
    cropTypeHi: string;
    cropTypeMr: string;
    landSize: number;
    landUnit: string;
    landCategory: 'marginal' | 'small' | 'medium' | 'large';
    scheme: string;
    schemeHi: string;
    schemeMr: string;
    schemeId: string;
    title: string;
    titleHi: string;
    titleMr: string;
    summary: string;
    summaryHi: string;
    summaryMr: string;
    fullStory?: string;
    fullStoryHi?: string;
    fullStoryMr?: string;
    benefitAmount: string;
    incomeIncrease?: string;
    yieldImprovement?: string;
    costSaving?: string;
    likes: number;
    comments: number;
    shares: number;
    views: number;
    isVerified: boolean;
    isFeatured: boolean;
    isPremium?: boolean;
    postedDaysAgo: number;
    videoUrl?: string;
    images?: string[];
    tags: string[];
}

interface CaseStudy {
    id: string;
    title: string;
    titleHi: string;
    titleMr: string;
    description: string;
    descriptionHi: string;
    descriptionMr: string;
    scheme: string;
    schemeHi: string;
    schemeMr: string;
    farmersImpacted: number;
    totalBenefits: string;
    region: string;
    regionHi: string;
    regionMr: string;
    duration: string;
    durationHi: string;
    durationMr: string;
    icon: string;
}

interface SchemeBenefitInfo {
    id: string;
    schemeName: string;
    schemeNameHi: string;
    schemeNameMr: string;
    icon: string;
    benefits: {
        title: string;
        titleHi: string;
        titleMr: string;
        value: string;
        valueHi: string;
        valueMr: string;
    }[];
    stats: {
        label: string;
        labelHi: string;
        labelMr: string;
        value: string;
    }[];
    lastUpdated: string;
    isPlaceholder?: boolean;
}

interface VideoTestimonial {
    id: string;
    title: string;
    titleHi: string;
    titleMr: string;
    farmerName: string;
    location: string;
    locationHi: string;
    locationMr: string;
    thumbnail?: string;
    duration: string;
    views: number;
    scheme: string;
    isPremium?: boolean;
}

// ─── Subscription Plan interface ────────────────────────────────
interface SubscriptionPlan {
    id: string;
    name: string;
    nameHi: string;
    nameMr: string;
    price: number;
    originalPrice?: number;
    period: 'monthly' | 'quarterly' | 'yearly';
    periodLabel: string;
    periodLabelHi: string;
    periodLabelMr: string;
    savePercent?: number;
    isPopular?: boolean;
    isBestValue?: boolean;
    features: {
        text: string;
        textHi: string;
        textMr: string;
        included: boolean;
    }[];
}

// ─── Subscription Plans Data ────────────────────────────────────
const subscriptionPlans: SubscriptionPlan[] = [
    {
        id: 'free',
        name: 'Basic',
        nameHi: 'बेसिक',
        nameMr: 'बेसिक',
        price: 0,
        period: 'monthly',
        periodLabel: 'Free Forever',
        periodLabelHi: 'हमेशा मुफ्त',
        periodLabelMr: 'कायम मोफत',
        features: [
            { text: 'Read community stories', textHi: 'समुदाय कहानियां पढ़ें', textMr: 'समुदाय कथा वाचा', included: true },
            { text: 'Basic scheme search', textHi: 'बेसिक योजना खोज', textMr: 'बेसिक योजना शोध', included: true },
            { text: 'Save 5 stories', textHi: '5 कहानियां सेव करें', textMr: '5 कथा सेव्ह करा', included: true },
            { text: 'Expert consultation', textHi: 'विशेषज्ञ परामर्श', textMr: 'तज्ञ सल्लामसलत', included: false },
            { text: 'Market price alerts', textHi: 'बाजार मूल्य अलर्ट', textMr: 'बाजार भाव सूचना', included: false },
            { text: 'Download reports', textHi: 'रिपोर्ट डाउनलोड', textMr: 'अहवाल डाउनलोड', included: false },
        ],
    },
    {
        id: 'monthly',
        name: 'Pro',
        nameHi: 'प्रो',
        nameMr: 'प्रो',
        price: 99,
        period: 'monthly',
        periodLabel: '/month',
        periodLabelHi: '/माह',
        periodLabelMr: '/महिना',
        isPopular: true,
        features: [
            { text: 'All Basic features', textHi: 'सभी बेसिक सुविधाएं', textMr: 'सर्व बेसिक वैशिष्ट्ये', included: true },
            { text: 'Premium stories & videos', textHi: 'प्रीमियम कहानियां और वीडियो', textMr: 'प्रीमियम कथा आणि व्हिडिओ', included: true },
            { text: 'Expert consultation (2/month)', textHi: 'विशेषज्ञ परामर्श (2/माह)', textMr: 'तज्ञ सल्ला (2/महिना)', included: true },
            { text: 'Market price alerts', textHi: 'बाजार मूल्य अलर्ट', textMr: 'बाजार भाव सूचना', included: true },
            { text: 'Crop advisory', textHi: 'फसल सलाहकार', textMr: 'पीक सल्लागार', included: true },
            { text: 'Ad-free experience', textHi: 'विज्ञापन मुक्त', textMr: 'जाहिरात मुक्त', included: false },
        ],
    },
    {
        id: 'quarterly',
        name: 'Pro+',
        nameHi: 'प्रो+',
        nameMr: 'प्रो+',
        price: 249,
        originalPrice: 297,
        period: 'quarterly',
        periodLabel: '/quarter',
        periodLabelHi: '/तिमाही',
        periodLabelMr: '/तिमाही',
        savePercent: 16,
        features: [
            { text: 'All Pro features', textHi: 'सभी प्रो सुविधाएं', textMr: 'सर्व प्रो वैशिष्ट्ये', included: true },
            { text: 'Unlimited consultations', textHi: 'असीमित परामर्श', textMr: 'अमर्यादित सल्ला', included: true },
            { text: 'Weather forecast alerts', textHi: 'मौसम पूर्वानुमान', textMr: 'हवामान अंदाज', included: true },
            { text: 'Download reports', textHi: 'रिपोर्ट डाउनलोड', textMr: 'अहवाल डाउनलोड', included: true },
            { text: 'Ad-free experience', textHi: 'विज्ञापन मुक्त', textMr: 'जाहिरात मुक्त', included: true },
            { text: 'Community leader badge', textHi: 'समुदाय नेता बैज', textMr: 'समुदाय नेता बॅज', included: false },
        ],
    },
    {
        id: 'yearly',
        name: 'Elite',
        nameHi: 'एलीट',
        nameMr: 'एलीट',
        price: 799,
        originalPrice: 1188,
        period: 'yearly',
        periodLabel: '/year',
        periodLabelHi: '/वर्ष',
        periodLabelMr: '/वर्ष',
        savePercent: 33,
        isBestValue: true,
        features: [
            { text: 'All Pro+ features', textHi: 'सभी प्रो+ सुविधाएं', textMr: 'सर्व प्रो+ वैशिष्ट्ये', included: true },
            { text: 'Priority govt scheme alerts', textHi: 'प्राथमिकता योजना अलर्ट', textMr: 'प्राधान्य योजना सूचना', included: true },
            { text: 'Direct expert chat', textHi: 'सीधी विशेषज्ञ चैट', textMr: 'थेट तज्ञ चॅट', included: true },
            { text: 'Community leader badge', textHi: 'समुदाय नेता बैज', textMr: 'समुदाय नेता बॅज', included: true },
            { text: 'Personalized crop plan', textHi: 'व्यक्तिगत फसल योजना', textMr: 'वैयक्तिक पीक योजना', included: true },
            { text: 'Premium phone support', textHi: 'प्रीमियम फोन सहायता', textMr: 'प्रीमियम फोन मदत', included: true },
        ],
    },
];

// ─── Sample Success Stories Data ────────────────────────────────
const successStoriesData: SuccessStory[] = [
    {
        id: '1',
        farmerName: 'Ramesh Patil',
        farmerNameHi: 'रमेश पाटिल',
        farmerNameMr: 'रमेश पाटील',
        location: 'Nashik, Maharashtra',
        locationHi: 'नासिक, महाराष्ट्र',
        locationMr: 'नाशिक, महाराष्ट्र',
        state: 'maharashtra',
        cropType: 'Grapes & Vegetables',
        cropTypeHi: 'अंगूर और सब्जियां',
        cropTypeMr: 'द्राक्षे आणि भाज्या',
        landSize: 2.5,
        landUnit: 'Hectares',
        landCategory: 'medium',
        scheme: 'PM-Kisan Samman Nidhi',
        schemeHi: 'प्रधानमंत्री किसान सम्मान निधि',
        schemeMr: 'प्रधानमंत्री किसान सन्मान निधी',
        schemeId: 'pm-kisan',
        title: 'From Struggling to Thriving: My PM-Kisan Journey',
        titleHi: 'संघर्ष से सफलता तक: मेरी पीएम-किसान यात्रा',
        titleMr: 'संघर्षातून यशाकडे: माझा पीएम-किसान प्रवास',
        summary: 'With ₹6,000 annual support from PM-Kisan, I invested in quality seeds and fertilizers. My grape yield increased by 40% in just two seasons.',
        summaryHi: 'पीएम-किसान से ₹6,000 वार्षिक सहायता के साथ, मैंने गुणवत्ता वाले बीज और उर्वरकों में निवेश किया। मेरी अंगूर की उपज सिर्फ दो सीजन में 40% बढ़ गई।',
        summaryMr: 'पीएम-किसान मधून ₹6,000 वार्षिक मदतीने, मी दर्जेदार बियाणे आणि खतांमध्ये गुंतवणूक केली. माझ्या द्राक्षांचे उत्पादन फक्त दोन हंगामात 40% वाढले.',
        benefitAmount: '₹18,000',
        incomeIncrease: '45%',
        yieldImprovement: '40%',
        likes: 234,
        comments: 45,
        shares: 89,
        views: 1250,
        isVerified: true,
        isFeatured: true,
        postedDaysAgo: 3,
        tags: ['pm-kisan', 'grapes', 'success', 'maharashtra'],
    },
    {
        id: '2',
        farmerName: 'Gurpreet Singh',
        farmerNameHi: 'गुरप्रीत सिंह',
        farmerNameMr: 'गुरप्रीत सिंग',
        location: 'Ludhiana, Punjab',
        locationHi: 'लुधियाना, पंजाब',
        locationMr: 'लुधियाना, पंजाब',
        state: 'punjab',
        cropType: 'Wheat & Rice',
        cropTypeHi: 'गेहूं और धान',
        cropTypeMr: 'गहू आणि तांदूळ',
        landSize: 5,
        landUnit: 'Hectares',
        landCategory: 'large',
        scheme: 'PM Fasal Bima Yojana',
        schemeHi: 'प्रधानमंत्री फसल बीमा योजना',
        schemeMr: 'प्रधानमंत्री पीक विमा योजना',
        schemeId: 'pmfby',
        title: 'Crop Insurance Saved My Family After Floods',
        titleHi: 'बाढ़ के बाद फसल बीमा ने मेरे परिवार को बचाया',
        titleMr: 'पुरानंतर पीक विम्याने माझ्या कुटुंबाला वाचवले',
        summary: 'When unexpected floods destroyed 80% of my wheat crop, PMFBY claim of ₹1.2 lakh helped me recover and replant for the next season.',
        summaryHi: 'जब अचानक बाढ़ ने मेरी 80% गेहूं की फसल नष्ट कर दी, तो PMFBY दावे से ₹1.2 लाख ने मुझे अगले सीजन के लिए ठीक होने और फिर से बुवाई करने में मदद की।',
        summaryMr: 'जेव्हा अनपेक्षित पुराने माझ्या 80% गहू पिकाचा नाश केला, तेव्हा PMFBY दाव्यातून ₹1.2 लाख ने मला पुन्हा उभे राहण्यास मदत केली.',
        benefitAmount: '₹1,20,000',
        costSaving: '₹85,000',
        likes: 567,
        comments: 123,
        shares: 234,
        views: 3400,
        isVerified: true,
        isFeatured: true,
        postedDaysAgo: 7,
        videoUrl: 'https://example.com/video1',
        tags: ['pmfby', 'insurance', 'wheat', 'punjab', 'flood'],
    },
    {
        id: '3',
        farmerName: 'Lakshmi Devi',
        farmerNameHi: 'लक्ष्मी देवी',
        farmerNameMr: 'लक्ष्मी देवी',
        location: 'Jaipur, Rajasthan',
        locationHi: 'जयपुर, राजस्थान',
        locationMr: 'जयपूर, राजस्थान',
        state: 'rajasthan',
        cropType: 'Pulses & Oilseeds',
        cropTypeHi: 'दालें और तिलहन',
        cropTypeMr: 'डाळी आणि तेलबिया',
        landSize: 1.5,
        landUnit: 'Hectares',
        landCategory: 'small',
        scheme: 'Kisan Credit Card',
        schemeHi: 'किसान क्रेडिट कार्ड',
        schemeMr: 'किसान क्रेडिट कार्ड',
        schemeId: 'kcc',
        title: 'KCC Helped Me Become an Independent Farmer',
        titleHi: 'KCC ने मुझे स्वतंत्र किसान बनने में मदद की',
        titleMr: 'KCC ने मला स्वतंत्र शेतकरी बनण्यास मदत केली',
        summary: 'As a woman farmer, getting credit was always difficult. KCC gave me ₹2 lakh at just 4% interest, helping me buy better equipment and seeds.',
        summaryHi: 'एक महिला किसान के रूप में, क्रेडिट पाना हमेशा मुश्किल था। KCC ने मुझे सिर्फ 4% ब्याज पर ₹2 लाख दिए।',
        summaryMr: 'एक महिला शेतकरी म्हणून, कर्ज मिळवणे कठीण होते. KCC ने मला फक्त 4% व्याजावर ₹2 लाख दिले.',
        benefitAmount: '₹2,00,000',
        incomeIncrease: '60%',
        likes: 456,
        comments: 89,
        shares: 167,
        views: 2100,
        isVerified: true,
        isFeatured: false,
        postedDaysAgo: 12,
        tags: ['kcc', 'women-farmer', 'pulses', 'rajasthan'],
    },
    {
        id: '4',
        farmerName: 'Suresh Kumar',
        farmerNameHi: 'सुरेश कुमार',
        farmerNameMr: 'सुरेश कुमार',
        location: 'Kanpur, Uttar Pradesh',
        locationHi: 'कानपुर, उत्तर प्रदेश',
        locationMr: 'कानपूर, उत्तर प्रदेश',
        state: 'up',
        cropType: 'Sugarcane',
        cropTypeHi: 'गन्ना',
        cropTypeMr: 'ऊस',
        landSize: 0.8,
        landUnit: 'Hectares',
        landCategory: 'marginal',
        scheme: 'Soil Health Card',
        schemeHi: 'मृदा स्वास्थ्य कार्ड',
        schemeMr: 'मृदा आरोग्य कार्ड',
        schemeId: 'soil-health',
        title: 'Soil Testing Changed How I Farm',
        titleHi: 'मिट्टी परीक्षण ने मेरी खेती का तरीका बदल दिया',
        titleMr: 'माती परीक्षणाने माझी शेती पद्धत बदलली',
        summary: 'Free soil testing showed my land lacked specific nutrients. Following the recommendations, I reduced fertilizer costs by 30% while improving yield.',
        summaryHi: 'मुफ्त मिट्टी परीक्षण से पता चला कि मेरी जमीन में पोषक तत्वों की कमी है। मैंने उर्वरक लागत 30% कम की।',
        summaryMr: 'मोफत माती परीक्षणाने दाखवले की माझ्या जमिनीत पोषक तत्वांची कमतरता आहे. मी खत खर्च 30% कमी केला.',
        benefitAmount: '₹5,000',
        costSaving: '₹12,000',
        yieldImprovement: '25%',
        likes: 189,
        comments: 34,
        shares: 56,
        views: 890,
        isVerified: true,
        isFeatured: false,
        postedDaysAgo: 21,
        tags: ['soil-health', 'sugarcane', 'up', 'marginal-farmer'],
    },
    {
        id: '5',
        farmerName: 'Prakash Yadav',
        farmerNameHi: 'प्रकाश यादव',
        farmerNameMr: 'प्रकाश यादव',
        location: 'Bhopal, Madhya Pradesh',
        locationHi: 'भोपाल, मध्य प्रदेश',
        locationMr: 'भोपाळ, मध्य प्रदेश',
        state: 'mp',
        cropType: 'Cotton',
        cropTypeHi: 'कपास',
        cropTypeMr: 'कापूस',
        landSize: 3,
        landUnit: 'Hectares',
        landCategory: 'medium',
        scheme: 'PM-KUSUM Solar Pump',
        schemeHi: 'पीएम-कुसुम सोलर पंप',
        schemeMr: 'पीएम-कुसुम सोलर पंप',
        schemeId: 'pm-kusum',
        title: 'Solar Pump Ended My Electricity Worries',
        titleHi: 'सोलर पंप ने मेरी बिजली की चिंताएं खत्म कीं',
        titleMr: 'सोलर पंपाने माझ्या विजेच्या चिंता संपवल्या',
        summary: 'With 60% subsidy on solar pump through PM-KUSUM, I now have reliable irrigation. Saving ₹15,000 yearly on electricity bills.',
        summaryHi: 'पीएम-कुसुम से सोलर पंप पर 60% सब्सिडी के साथ, अब मेरे पास विश्वसनीय सिंचाई है। बिजली बिलों पर सालाना ₹15,000 की बचत।',
        summaryMr: 'पीएम-कुसुम द्वारे सोलर पंपावर 60% अनुदानासह, आता माझ्याकडे विश्वसनीय सिंचन आहे. वीज बिलांवर वार्षिक ₹15,000 बचत.',
        benefitAmount: '₹90,000',
        costSaving: '₹15,000/year',
        likes: 345,
        comments: 67,
        shares: 123,
        views: 1800,
        isVerified: true,
        isFeatured: true,
        postedDaysAgo: 5,
        tags: ['pm-kusum', 'solar', 'cotton', 'mp', 'irrigation'],
    },
    // ── Premium stories ──
    {
        id: 'p1',
        farmerName: 'Anita Sharma',
        farmerNameHi: 'अनिता शर्मा',
        farmerNameMr: 'अनिता शर्मा',
        location: 'Indore, MP',
        locationHi: 'इंदौर, मध्य प्रदेश',
        locationMr: 'इंदौर, मध्य प्रदेश',
        state: 'mp',
        cropType: 'Soybean & Wheat',
        cropTypeHi: 'सोयाबीन और गेहूं',
        cropTypeMr: 'सोयाबीन आणि गहू',
        landSize: 4,
        landUnit: 'Hectares',
        landCategory: 'large',
        scheme: 'Multiple Schemes',
        schemeHi: 'कई योजनाएं',
        schemeMr: 'अनेक योजना',
        schemeId: 'multi',
        title: 'How I Combined 5 Schemes to Double My Income',
        titleHi: 'मैंने 5 योजनाओं को मिलाकर अपनी आय कैसे दोगुनी की',
        titleMr: 'मी 5 योजना एकत्र करून माझे उत्पन्न कसे दुप्पट केले',
        summary: 'Detailed strategy of combining PM-Kisan, KCC, PMFBY, Soil Health Card and PM-KUSUM to maximize benefits. Expert analysis included.',
        summaryHi: 'लाभ अधिकतम करने के लिए पीएम-किसान, KCC, PMFBY, मृदा स्वास्थ्य कार्ड और पीएम-कुसुम को मिलाने की विस्तृत रणनीति।',
        summaryMr: 'लाभ जास्तीत जास्त करण्यासाठी पीएम-किसान, KCC, PMFBY, मृदा आरोग्य कार्ड आणि पीएम-कुसुम एकत्र करण्याची तपशीलवार रणनीती.',
        benefitAmount: '₹3,50,000',
        incomeIncrease: '110%',
        yieldImprovement: '55%',
        costSaving: '₹45,000/year',
        likes: 1200,
        comments: 340,
        shares: 567,
        views: 15000,
        isVerified: true,
        isFeatured: false,
        isPremium: true,
        postedDaysAgo: 2,
        tags: ['multi-scheme', 'strategy', 'premium', 'mp'],
    },
    {
        id: 'p2',
        farmerName: 'Rajendra Deshmukh',
        farmerNameHi: 'राजेंद्र देशमुख',
        farmerNameMr: 'राजेंद्र देशमुख',
        location: 'Pune, Maharashtra',
        locationHi: 'पुणे, महाराष्ट्र',
        locationMr: 'पुणे, महाराष्ट्र',
        state: 'maharashtra',
        cropType: 'Organic Farming',
        cropTypeHi: 'जैविक खेती',
        cropTypeMr: 'सेंद्रिय शेती',
        landSize: 3,
        landUnit: 'Hectares',
        landCategory: 'medium',
        scheme: 'Paramparagat Krishi Vikas',
        schemeHi: 'परंपरागत कृषि विकास',
        schemeMr: 'परंपरागत कृषी विकास',
        schemeId: 'pkvy',
        title: 'Organic Farming: From ₹2L to ₹12L Revenue',
        titleHi: 'जैविक खेती: ₹2L से ₹12L राजस्व तक',
        titleMr: 'सेंद्रिय शेती: ₹2L ते ₹12L उत्पन्न',
        summary: 'Complete guide on transitioning to organic farming with government subsidies. Includes market linkage strategy and certification process.',
        summaryHi: 'सरकारी सब्सिडी के साथ जैविक खेती में बदलाव की पूरी गाइड। बाजार लिंकेज और प्रमाणन प्रक्रिया शामिल।',
        summaryMr: 'सरकारी अनुदानासह सेंद्रिय शेतीकडे संक्रमणाचे संपूर्ण मार्गदर्शक. बाजार जोडणी आणि प्रमाणन प्रक्रिया समाविष्ट.',
        benefitAmount: '₹12,00,000',
        incomeIncrease: '500%',
        costSaving: '₹80,000/year',
        likes: 890,
        comments: 234,
        shares: 445,
        views: 12000,
        isVerified: true,
        isFeatured: false,
        isPremium: true,
        postedDaysAgo: 4,
        tags: ['organic', 'premium', 'maharashtra', 'high-income'],
    },
];

const caseStudiesData: CaseStudy[] = [
    {
        id: 'cs1',
        title: 'PM-Kisan Impact in Maharashtra',
        titleHi: 'महाराष्ट्र में पीएम-किसान का प्रभाव',
        titleMr: 'महाराष्ट्रातील पीएम-किसान प्रभाव',
        description: 'How direct benefit transfer transformed farming in Vidarbha region',
        descriptionHi: 'कैसे प्रत्यक्ष लाभ हस्तांतरण ने विदर्भ क्षेत्र में खेती को बदल दिया',
        descriptionMr: 'थेट लाभ हस्तांतरणाने विदर्भ प्रदेशातील शेती कशी बदलली',
        scheme: 'PM-Kisan', schemeHi: 'पीएम-किसान', schemeMr: 'पीएम-किसान',
        farmersImpacted: 125000,
        totalBenefits: '₹75 Cr',
        region: 'Vidarbha, Maharashtra', regionHi: 'विदर्भ, महाराष्ट्र', regionMr: 'विदर्भ, महाराष्ट्र',
        duration: '2023-2024', durationHi: '2023-2024', durationMr: '2023-2024',
        icon: '🏛️',
    },
    {
        id: 'cs2',
        title: 'PMFBY Success in Flood-Prone Areas',
        titleHi: 'बाढ़ प्रवण क्षेत्रों में PMFBY सफलता',
        titleMr: 'पूरप्रवण भागांत PMFBY यश',
        description: 'Crop insurance coverage and claim settlement in Bihar & UP',
        descriptionHi: 'बिहार और यूपी में फसल बीमा कवरेज और दावा निपटान',
        descriptionMr: 'बिहार आणि यूपी मध्ये पीक विमा कव्हरेज',
        scheme: 'PMFBY', schemeHi: 'पीएमएफबीवाई', schemeMr: 'पीएमएफबीवाय',
        farmersImpacted: 340000,
        totalBenefits: '₹420 Cr',
        region: 'Bihar & UP', regionHi: 'बिहार और यूपी', regionMr: 'बिहार आणि यूपी',
        duration: 'Kharif 2023', durationHi: 'खरीफ 2023', durationMr: 'खरीप 2023',
        icon: '🌾',
    },
];

const schemeBenefitsData: SchemeBenefitInfo[] = [
    {
        id: 'pm-kisan-benefits',
        schemeName: 'PM-Kisan Samman Nidhi',
        schemeNameHi: 'पीएम-किसान सम्मान निधि',
        schemeNameMr: 'पीएम-किसान सन्मान निधी',
        icon: '🏛️',
        benefits: [
            { title: 'Annual Support', titleHi: 'वार्षिक सहायता', titleMr: 'वार्षिक मदत', value: '₹6,000/year', valueHi: '₹6,000/वर्ष', valueMr: '₹6,000/वर्ष' },
            { title: 'Installments', titleHi: 'किश्तें', titleMr: 'हप्ते', value: '3 x ₹2,000', valueHi: '₹2,000 की 3 किश्तें', valueMr: '₹2,000 चे 3 हप्ते' },
        ],
        stats: [
            { label: 'Beneficiaries', labelHi: 'लाभार्थी', labelMr: 'लाभार्थी', value: '11 Cr+' },
            { label: 'Disbursed', labelHi: 'वितरित', labelMr: 'वितरित', value: '₹2.5L Cr+' },
        ],
        lastUpdated: '2024-01-15',
    },
    {
        id: 'pmfby-benefits',
        schemeName: 'PM Fasal Bima Yojana',
        schemeNameHi: 'पीएम फसल बीमा योजना',
        schemeNameMr: 'पीएम पीक विमा योजना',
        icon: '🌾',
        benefits: [
            { title: 'Premium (Kharif)', titleHi: 'प्रीमियम (खरीफ)', titleMr: 'प्रीमियम (खरीप)', value: '2%', valueHi: '2%', valueMr: '2%' },
            { title: 'Premium (Rabi)', titleHi: 'प्रीमियम (रबी)', titleMr: 'प्रीमियम (रब्बी)', value: '1.5%', valueHi: '1.5%', valueMr: '1.5%' },
        ],
        stats: [
            { label: 'Claims Settled', labelHi: 'दावे निपटाए', labelMr: 'दावे निकाली', value: '4 Cr+' },
            { label: 'Coverage', labelHi: 'कवरेज', labelMr: 'कव्हरेज', value: '₹2L Cr+' },
        ],
        lastUpdated: '2024-01-10',
    },
];

const videoTestimonialsData: VideoTestimonial[] = [
    {
        id: 'v1',
        title: 'My PM-Kisan Success Story',
        titleHi: 'मेरी पीएम-किसान सफलता की कहानी',
        titleMr: 'माझी पीएम-किसान यशोगाथा',
        farmerName: 'Ramesh Patil',
        location: 'Nashik, MH', locationHi: 'नासिक, महाराष्ट्र', locationMr: 'नाशिक, महाराष्ट्र',
        duration: '3:45', views: 12500, scheme: 'PM-Kisan',
    },
    {
        id: 'v2',
        title: 'How Crop Insurance Saved My Farm',
        titleHi: 'फसल बीमा ने कैसे मेरा खेत बचाया',
        titleMr: 'पीक विम्याने माझी शेती कशी वाचवली',
        farmerName: 'Gurpreet Singh',
        location: 'Ludhiana, PB', locationHi: 'लुधियाना, पंजाब', locationMr: 'लुधियाना, पंजाब',
        duration: '5:20', views: 34000, scheme: 'PMFBY',
    },
    {
        id: 'v3',
        title: 'Expert: Maximize 5 Schemes Together',
        titleHi: 'विशेषज्ञ: 5 योजनाएं एक साथ अधिकतम करें',
        titleMr: 'तज्ञ: 5 योजना एकत्र जास्तीत जास्त करा',
        farmerName: 'Dr. Anil Verma',
        location: 'Delhi', locationHi: 'दिल्ली', locationMr: 'दिल्ली',
        duration: '12:30', views: 45000, scheme: 'Multiple',
        isPremium: true,
    },
];

// ─── Component ──────────────────────────────────────────────────
export function CommunityEngagement() {
    const navigate = useNavigate();
    const { language } = useLanguage();
    const { userData } = useUser();
    const isHindi = language === 'hi';
    const isMarathi = language === 'mr';

    const t = useCallback((key: keyof typeof translations) => {
        const translation = translations[key];
        if (translation) {
            if (isMarathi && 'mr' in translation) return translation.mr;
            if (isHindi && 'hi' in translation) return translation.hi;
            return translation.en;
        }
        return key;
    }, [isHindi, isMarathi]);

    // ─── State ────────────────────────────────────────────────
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'all' | 'recommended' | 'trending' | 'recent'>('all');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedCropType, setSelectedCropType] = useState('all');
    const [selectedLandSize, setSelectedLandSize] = useState('all');
    const [selectedScheme, setSelectedScheme] = useState('all');
    const [selectedRegion, setSelectedRegion] = useState('all');
    const [expandedStory, setExpandedStory] = useState<string | null>(null);
    const [savedStories, setSavedStories] = useState<Set<string>>(new Set());
    const [likedStories, setLikedStories] = useState<Set<string>>(new Set());

    // Subscription state
    const [showSubscription, setShowSubscription] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [isSubscribed, setIsSubscribed] = useState(() => {
        return localStorage.getItem('jansahayak-premium') === 'true';
    });
    const [currentPlanId, setCurrentPlanId] = useState(() => {
        return localStorage.getItem('jansahayak-plan') || 'free';
    });
    const [showPremiumToast, setShowPremiumToast] = useState(false);
    const [premiumToastMsg, setPremiumToastMsg] = useState('');

    // ─── Filter options ───────────────────────────────────────
    const cropTypes = [
        { key: 'all', en: 'All Crops', hi: 'सभी फसलें', mr: 'सर्व पिके' },
        { key: 'wheat', en: 'Wheat', hi: 'गेहूं', mr: 'गहू' },
        { key: 'rice', en: 'Rice', hi: 'धान', mr: 'तांदूळ' },
        { key: 'cotton', en: 'Cotton', hi: 'कपास', mr: 'कापूस' },
        { key: 'sugarcane', en: 'Sugarcane', hi: 'गन्ना', mr: 'ऊस' },
        { key: 'vegetables', en: 'Vegetables', hi: 'सब्जियां', mr: 'भाज्या' },
        { key: 'fruits', en: 'Fruits', hi: 'फल', mr: 'फळे' },
        { key: 'pulses', en: 'Pulses', hi: 'दालें', mr: 'डाळी' },
    ];

    const landSizes = [
        { key: 'all', en: 'All Sizes', hi: 'सभी आकार', mr: 'सर्व आकार' },
        { key: 'marginal', en: 'Marginal (<1 ha)', hi: 'सीमांत (<1 हे)', mr: 'अल्प (<1 हे)' },
        { key: 'small', en: 'Small (1-2 ha)', hi: 'छोटा (1-2 हे)', mr: 'लहान (1-2 हे)' },
        { key: 'medium', en: 'Medium (2-4 ha)', hi: 'मध्यम (2-4 हे)', mr: 'मध्यम (2-4 हे)' },
        { key: 'large', en: 'Large (>4 ha)', hi: 'बड़ा (>4 हे)', mr: 'मोठा (>4 हे)' },
    ];

    const schemes = [
        { key: 'all', en: 'All Schemes', hi: 'सभी योजनाएं', mr: 'सर्व योजना' },
        { key: 'pm-kisan', en: 'PM-Kisan', hi: 'पीएम-किसान', mr: 'पीएम-किसान' },
        { key: 'pmfby', en: 'PM Fasal Bima', hi: 'पीएम फसल बीमा', mr: 'पीएम पीक विमा' },
        { key: 'kcc', en: 'Kisan Credit Card', hi: 'किसान क्रेडिट कार्ड', mr: 'किसान क्रेडिट कार्ड' },
        { key: 'soil-health', en: 'Soil Health Card', hi: 'मृदा स्वास्थ्य कार्ड', mr: 'मृदा आरोग्य कार्ड' },
        { key: 'pm-kusum', en: 'PM-KUSUM', hi: 'पीएम-कुसुम', mr: 'पीएम-कुसुम' },
    ];

    const regions = [
        { key: 'all', en: 'All Regions', hi: 'सभी क्षेत्र', mr: 'सर्व प्रदेश' },
        { key: 'maharashtra', en: 'Maharashtra', hi: 'महाराष्ट्र', mr: 'महाराष्ट्र' },
        { key: 'punjab', en: 'Punjab', hi: 'पंजाब', mr: 'पंजाब' },
        { key: 'up', en: 'UP', hi: 'उत्तर प्रदेश', mr: 'उत्तर प्रदेश' },
        { key: 'mp', en: 'MP', hi: 'मध्य प्रदेश', mr: 'मध्य प्रदेश' },
        { key: 'rajasthan', en: 'Rajasthan', hi: 'राजस्थान', mr: 'राजस्थान' },
    ];

    // ─── Helpers ───────────────────────────────────────────────
    const getOptionLabel = (option: { key: string; en: string; hi: string; mr: string }) => {
        if (isMarathi) return option.mr;
        if (isHindi) return option.hi;
        return option.en;
    };
    const getStoryTitle = (s: SuccessStory) => isMarathi ? s.titleMr : isHindi ? s.titleHi : s.title;
    const getStorySummary = (s: SuccessStory) => isMarathi ? s.summaryMr : isHindi ? s.summaryHi : s.summary;
    const getFarmerName = (s: SuccessStory) => isMarathi ? s.farmerNameMr : isHindi ? s.farmerNameHi : s.farmerName;
    const getLocation = (s: SuccessStory) => isMarathi ? s.locationMr : isHindi ? s.locationHi : s.location;
    const getCropType = (s: SuccessStory) => isMarathi ? s.cropTypeMr : isHindi ? s.cropTypeHi : s.cropType;
    const getSchemeName = (s: SuccessStory) => isMarathi ? s.schemeMr : isHindi ? s.schemeHi : s.scheme;

    const getTimeAgo = (days: number) => {
        if (days < 7) return `${days} ${t('daysAgo')}`;
        if (days < 30) return `${Math.floor(days / 7)} ${t('weeksAgo')}`;
        return `${Math.floor(days / 30)} ${t('monthsAgo')}`;
    };

    // ─── Filtered stories ─────────────────────────────────────
    const filteredStories = useMemo(() => {
        let stories = [...successStoriesData];
        if (selectedCropType !== 'all') stories = stories.filter(s => s.tags.some(tag => tag.includes(selectedCropType)));
        if (selectedLandSize !== 'all') stories = stories.filter(s => s.landCategory === selectedLandSize);
        if (selectedScheme !== 'all') stories = stories.filter(s => s.schemeId === selectedScheme);
        if (selectedRegion !== 'all') stories = stories.filter(s => s.state === selectedRegion);
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            stories = stories.filter(s =>
                s.title.toLowerCase().includes(q) || s.titleHi.includes(searchQuery) || s.titleMr.includes(searchQuery) ||
                s.scheme.toLowerCase().includes(q) || s.cropType.toLowerCase().includes(q) || s.farmerName.toLowerCase().includes(q)
            );
        }
        switch (activeTab) {
            case 'recommended':
                stories = stories.filter(s => {
                    const matchesState = !userData.state || s.state === userData.state.toLowerCase();
                    const matchesLandSize = !userData.landSize ||
                        (userData.landSize < 1 && s.landCategory === 'marginal') ||
                        (userData.landSize >= 1 && userData.landSize < 2 && s.landCategory === 'small') ||
                        (userData.landSize >= 2 && userData.landSize < 4 && s.landCategory === 'medium') ||
                        (userData.landSize >= 4 && s.landCategory === 'large');
                    return matchesState || matchesLandSize;
                });
                break;
            case 'trending':
                stories = stories.sort((a, b) => (b.likes + b.shares * 2) - (a.likes + a.shares * 2));
                break;
            case 'recent':
                stories = stories.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
                break;
        }
        return stories;
    }, [selectedCropType, selectedLandSize, selectedScheme, selectedRegion, searchQuery, activeTab, userData]);

    const featuredStories = useMemo(() => successStoriesData.filter(s => s.isFeatured).slice(0, 3), []);
    const premiumStories = useMemo(() => successStoriesData.filter(s => s.isPremium), []);

    // ─── Handlers ─────────────────────────────────────────────
    const handleLike = useCallback((id: string) => {
        setLikedStories(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    }, []);
    const handleSave = useCallback((id: string) => {
        setSavedStories(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    }, []);
    const handleShare = useCallback((story: SuccessStory) => {
        const text = `${getFarmerName(story)}: ${getStoryTitle(story)}`;
        navigator.share ? navigator.share({ title: getStoryTitle(story), text }).catch(() => { }) : navigator.clipboard?.writeText(text).catch(() => { });
    }, [isHindi, isMarathi]);
    const clearFilters = useCallback(() => {
        setSelectedCropType('all'); setSelectedLandSize('all'); setSelectedScheme('all'); setSelectedRegion('all');
    }, []);
    const activeFiltersCount = useMemo(() => {
        let c = 0;
        if (selectedCropType !== 'all') c++;
        if (selectedLandSize !== 'all') c++;
        if (selectedScheme !== 'all') c++;
        if (selectedRegion !== 'all') c++;
        return c;
    }, [selectedCropType, selectedLandSize, selectedScheme, selectedRegion]);

    // ─── Subscription handlers ────────────────────────────────
    const handleSubscribe = useCallback((planId: string) => {
        if (planId === 'free') return;
        setIsSubscribed(true);
        setCurrentPlanId(planId);
        localStorage.setItem('jansahayak-premium', 'true');
        localStorage.setItem('jansahayak-plan', planId);
        setShowSubscription(false);
        setPremiumToastMsg(
            isMarathi ? 'प्रीमियम सक्रिय! सर्व वैशिष्ट्ये अनलॉक झाली.' :
                isHindi ? 'प्रीमियम सक्रिय! सभी सुविधाएं अनलॉक हुईं।' :
                    'Premium activated! All features unlocked.'
        );
        setShowPremiumToast(true);
        setTimeout(() => setShowPremiumToast(false), 4000);
    }, [isHindi, isMarathi]);

    const handlePremiumContent = useCallback(() => {
        if (!isSubscribed) {
            setShowSubscription(true);
        }
    }, [isSubscribed]);

    // ─── Render Story Card ────────────────────────────────────
    const renderStoryCard = (story: SuccessStory, index: number, isFeaturedCard = false) => {
        const isExpanded = expandedStory === story.id;
        const isLiked = likedStories.has(story.id);
        const isSaved = savedStories.has(story.id);
        const locked = story.isPremium && !isSubscribed;

        return (
            <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className={`bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative ${isFeaturedCard ? 'border-l-4 border-l-[#F5A623]' : ''} ${story.isPremium ? 'ring-1 ring-[#F5A623]/30' : ''}`}
            >
                {/* Featured badge */}
                {story.isFeatured && !story.isPremium && (
                    <div className="bg-gradient-to-r from-[#F5A623] to-[#FFD93D] px-4 py-1.5 flex items-center gap-2">
                        <Star className="w-3.5 h-3.5 text-white" fill="white" />
                        <span className="text-[11px] font-bold text-white uppercase tracking-wide">{t('featuredStories')}</span>
                    </div>
                )}

                {/* Premium badge */}
                {story.isPremium && (
                    <div className="bg-gradient-to-r from-[#1A3C1A] via-[#2D6A2D] to-[#F5A623] px-4 py-1.5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Crown className="w-3.5 h-3.5 text-[#FFD93D]" />
                            <span className="text-[11px] font-bold text-white uppercase tracking-wide">{t('premiumStories')}</span>
                        </div>
                        {locked && <Lock className="w-3.5 h-3.5 text-white/70" />}
                    </div>
                )}

                <div className={`p-4 ${locked ? 'relative' : ''}`}>
                    {/* Farmer info */}
                    <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-[#2D6A2D]/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-[20px]">👨‍🌾</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                                <h4 className="font-semibold text-[14px] text-[#1C1C1E] truncate">{getFarmerName(story)}</h4>
                                {story.isVerified && (
                                    <div className="flex items-center gap-1 bg-[#97BC62]/10 px-1.5 py-0.5 rounded-full">
                                        <CheckCircle className="w-3 h-3 text-[#2D6A2D]" />
                                        <span className="text-[9px] font-medium text-[#2D6A2D]">{t('verified')}</span>
                                    </div>
                                )}
                                {story.isPremium && (
                                    <div className="flex items-center gap-1 bg-[#F5A623]/10 px-1.5 py-0.5 rounded-full">
                                        <Crown className="w-3 h-3 text-[#F5A623]" />
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
                                <MapPin className="w-3 h-3" /><span>{getLocation(story)}</span>
                                <span>•</span><Clock className="w-3 h-3" /><span>{getTimeAgo(story.postedDaysAgo)}</span>
                            </div>
                        </div>
                        <button onClick={() => handleSave(story.id)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isSaved ? 'bg-[#F5A623]/10' : 'bg-gray-50 hover:bg-gray-100'}`}>
                            <Bookmark className={`w-4 h-4 ${isSaved ? 'text-[#F5A623] fill-[#F5A623]' : 'text-gray-400'}`} />
                        </button>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                        <span className="px-2 py-0.5 bg-[#2D6A2D]/10 text-[#2D6A2D] rounded-full text-[10px] font-medium">{getSchemeName(story)}</span>
                        <span className="px-2 py-0.5 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-[10px] font-medium flex items-center gap-1">
                            <Wheat className="w-3 h-3" />{getCropType(story)}
                        </span>
                        <span className="px-2 py-0.5 bg-gray-100 text-[#6B7280] rounded-full text-[10px] font-medium">{story.landSize} {story.landUnit}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-[15px] text-[#1C1C1E] mb-2 leading-tight">{getStoryTitle(story)}</h3>

                    {/* Summary */}
                    <p className={`text-[13px] text-[#6B7280] leading-relaxed ${!isExpanded && !locked ? 'line-clamp-3' : ''} ${locked ? 'line-clamp-2' : ''}`}>
                        {getStorySummary(story)}
                    </p>

                    {/* Locked overlay */}
                    {locked && (
                        <div className="mt-3">
                            <div className="bg-gradient-to-t from-white via-white/95 to-transparent absolute bottom-0 left-0 right-0 h-40 pointer-events-none" />
                            <div className="relative z-10 bg-gradient-to-r from-[#1A3C1A] to-[#2D6A2D] rounded-2xl p-4 text-center">
                                <Lock className="w-6 h-6 text-[#FFD93D] mx-auto mb-2" />
                                <p className="text-white font-bold text-[14px] mb-1">{t('lockedContent')}</p>
                                <p className="text-white/70 text-[11px] mb-3">{t('unlockToRead')}</p>
                                <button
                                    onClick={handlePremiumContent}
                                    className="bg-[#F5A623] text-[#1C1C1E] px-5 py-2.5 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 mx-auto"
                                >
                                    <Crown className="w-4 h-4" />
                                    {t('unlockPremium')}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Expand/collapse (non-locked) */}
                    {!locked && (
                        <button onClick={() => setExpandedStory(isExpanded ? null : story.id)}
                            className="flex items-center gap-1 text-[#F5A623] text-[12px] font-medium mt-2">
                            {isExpanded ? <><ChevronUp className="w-4 h-4" />{isMarathi ? 'कमी दाखवा' : isHindi ? 'कम दिखाएं' : 'Show Less'}</>
                                : <><ChevronDown className="w-4 h-4" />{t('readMore')}</>}
                        </button>
                    )}

                    {/* Benefits */}
                    {!locked && (story.benefitAmount || story.incomeIncrease || story.yieldImprovement || story.costSaving) && (
                        <div className="grid grid-cols-2 gap-2 mt-3 bg-[#F7F3EE] rounded-2xl p-3">
                            {story.benefitAmount && (
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#97BC62]/20 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-[#2D6A2D]" /></div>
                                    <div><p className="text-[10px] text-[#6B7280]">{t('benefitReceived')}</p><p className="text-[13px] font-bold text-[#2D6A2D]">{story.benefitAmount}</p></div>
                                </div>
                            )}
                            {story.incomeIncrease && (
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#F5A623]/20 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-[#F5A623]" /></div>
                                    <div><p className="text-[10px] text-[#6B7280]">{t('incomeIncrease')}</p><p className="text-[13px] font-bold text-[#F5A623]">+{story.incomeIncrease}</p></div>
                                </div>
                            )}
                            {story.yieldImprovement && (
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#60A5FA]/20 flex items-center justify-center"><Wheat className="w-4 h-4 text-[#2563EB]" /></div>
                                    <div><p className="text-[10px] text-[#6B7280]">{t('yieldImprovement')}</p><p className="text-[13px] font-bold text-[#2563EB]">+{story.yieldImprovement}</p></div>
                                </div>
                            )}
                            {story.costSaving && (
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#34D399]/20 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-[#059669]" /></div>
                                    <div><p className="text-[10px] text-[#6B7280]">{t('costSaving')}</p><p className="text-[13px] font-bold text-[#059669]">{story.costSaving}</p></div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Video */}
                    {!locked && story.videoUrl && (
                        <button className="w-full mt-3 py-2.5 bg-[#2D6A2D]/5 border border-[#2D6A2D]/20 rounded-2xl flex items-center justify-center gap-2">
                            <Play className="w-4 h-4 text-[#2D6A2D]" /><span className="text-[12px] font-medium text-[#2D6A2D]">{t('watchVideo')}</span>
                        </button>
                    )}

                    {/* Engagement */}
                    {!locked && (
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <button onClick={() => handleLike(story.id)} className={`flex items-center gap-1.5 ${isLiked ? 'text-[#F87171]' : 'text-[#6B7280]'}`}>
                                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#F87171]' : ''}`} /><span className="text-[12px] font-medium">{story.likes + (isLiked ? 1 : 0)}</span>
                                </button>
                                <button className="flex items-center gap-1.5 text-[#6B7280]"><MessageCircle className="w-4 h-4" /><span className="text-[12px] font-medium">{story.comments}</span></button>
                                <button onClick={() => handleShare(story)} className="flex items-center gap-1.5 text-[#6B7280]"><Share2 className="w-4 h-4" /><span className="text-[12px] font-medium">{story.shares}</span></button>
                            </div>
                            <div className="flex items-center gap-1 text-[#9CA3AF]"><Eye className="w-3.5 h-3.5" /><span className="text-[11px]">{story.views.toLocaleString()}</span></div>
                        </div>
                    )}
                </div>
            </motion.div>
        );
    };

    // ─── Render Case Study ────────────────────────────────────
    const renderCaseStudyCard = (cs: CaseStudy) => (
        <div key={cs.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 min-w-[280px] snap-start">
            <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2D6A2D]/10 flex items-center justify-center flex-shrink-0"><span className="text-[24px]">{cs.icon}</span></div>
                <div className="flex-1">
                    <h4 className="font-semibold text-[14px] text-[#1C1C1E] line-clamp-2">{isMarathi ? cs.titleMr : isHindi ? cs.titleHi : cs.title}</h4>
                    <p className="text-[11px] text-[#6B7280] mt-0.5">{isMarathi ? cs.regionMr : isHindi ? cs.regionHi : cs.region}</p>
                </div>
            </div>
            <p className="text-[12px] text-[#6B7280] mb-3 line-clamp-2">{isMarathi ? cs.descriptionMr : isHindi ? cs.descriptionHi : cs.description}</p>
            <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-[#F7F3EE] rounded-2xl px-3 py-2"><p className="text-[10px] text-[#6B7280]">{t('happyFarmers')}</p><p className="text-[14px] font-bold text-[#2D6A2D]">{cs.farmersImpacted.toLocaleString()}+</p></div>
                <div className="bg-[#F7F3EE] rounded-2xl px-3 py-2"><p className="text-[10px] text-[#6B7280]">{t('totalBenefits')}</p><p className="text-[14px] font-bold text-[#F5A623]">{cs.totalBenefits}</p></div>
            </div>
            <button className="w-full py-2 border border-[#2D6A2D]/30 text-[#2D6A2D] rounded-2xl text-[12px] font-medium flex items-center justify-center gap-1.5">
                {t('readFull')}<ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );

    // ─── Render Video Card ────────────────────────────────────
    const renderVideoCard = (v: VideoTestimonial) => (
        <div key={v.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden min-w-[200px] snap-start relative">
            <div className="relative h-28 bg-gradient-to-br from-[#1A3C1A] to-[#2D6A2D] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"><Play className="w-6 h-6 text-white fill-white" /></div>
                <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-0.5 rounded text-white text-[10px] font-medium">{v.duration}</div>
                {v.isPremium && (
                    <div className="absolute top-2 left-2 bg-[#F5A623] px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Crown className="w-3 h-3 text-white" /><span className="text-[9px] font-bold text-white">PRO</span>
                    </div>
                )}
            </div>
            <div className="p-3">
                <h4 className="font-semibold text-[12px] text-[#1C1C1E] line-clamp-2 mb-1">{isMarathi ? v.titleMr : isHindi ? v.titleHi : v.title}</h4>
                <p className="text-[10px] text-[#6B7280]">{v.farmerName} • {v.views.toLocaleString()} {t('views')}</p>
            </div>
            {v.isPremium && !isSubscribed && (
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center rounded-3xl">
                    <button onClick={handlePremiumContent} className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-lg">
                        <Lock className="w-3.5 h-3.5 text-[#F5A623]" /><span className="text-[11px] font-bold text-[#1C1C1E]">{t('unlockPremium')}</span>
                    </button>
                </div>
            )}
        </div>
    );

    // ─── Render Scheme Benefit Card ───────────────────────────
    const renderSchemeBenefitCard = (b: SchemeBenefitInfo) => (
        <div key={b.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 min-w-[260px] snap-start">
            <div className="flex items-center gap-3 mb-3">
                <span className="text-[24px]">{b.icon}</span>
                <div>
                    <p className="font-semibold text-[14px] text-[#1C1C1E]">{isMarathi ? b.schemeNameMr : isHindi ? b.schemeNameHi : b.schemeName}</p>
                    {b.lastUpdated && <p className="text-[9px] text-[#9CA3AF]">{isMarathi ? 'अपडेट:' : isHindi ? 'अपडेट:' : 'Updated:'} {b.lastUpdated}</p>}
                </div>
            </div>
            <div className="space-y-2 mb-3">
                {b.benefits.map((bf, i) => (
                    <div key={i} className="flex justify-between items-center bg-[#F7F3EE] rounded-2xl px-3 py-2">
                        <span className="text-[11px] text-[#6B7280]">{isMarathi ? bf.titleMr : isHindi ? bf.titleHi : bf.title}</span>
                        <span className="text-[12px] font-semibold text-[#2D6A2D]">{isMarathi ? bf.valueMr : isHindi ? bf.valueHi : bf.value}</span>
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
                {b.stats.map((s, i) => (
                    <div key={i} className="text-center">
                        <p className="text-[16px] font-bold text-[#F5A623]">{s.value}</p>
                        <p className="text-[9px] text-[#6B7280]">{isMarathi ? s.labelMr : isHindi ? s.labelHi : s.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    // ─── Render Subscription Plan Card ────────────────────────
    const renderPlanCard = (plan: SubscriptionPlan) => {
        const isActive = currentPlanId === plan.id;
        const isSelected = selectedPlan === plan.id;
        const planName = isMarathi ? plan.nameMr : isHindi ? plan.nameHi : plan.name;
        const periodLabel = isMarathi ? plan.periodLabelMr : isHindi ? plan.periodLabelHi : plan.periodLabel;

        return (
            <motion.div
                key={plan.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`rounded-3xl p-4 border-2 transition-all cursor-pointer relative overflow-hidden ${isSelected
                    ? 'border-[#F5A623] bg-[#F5A623]/5 shadow-lg shadow-[#F5A623]/10'
                    : isActive
                        ? 'border-[#2D6A2D] bg-[#2D6A2D]/5'
                        : 'border-gray-200 bg-white'
                    }`}
            >
                {/* Popular / Best Value badge */}
                {plan.isPopular && (
                    <div className="absolute top-0 right-0 bg-[#F5A623] text-white text-[9px] font-bold px-3 py-1 rounded-bl-2xl">
                        {t('popular')}
                    </div>
                )}
                {plan.isBestValue && (
                    <div className="absolute top-0 right-0 bg-[#2D6A2D] text-white text-[9px] font-bold px-3 py-1 rounded-bl-2xl">
                        {t('bestValue')}
                    </div>
                )}

                <div className="flex items-start justify-between mb-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <h4 className="font-bold text-[16px] text-[#1C1C1E]">{planName}</h4>
                            {isActive && (
                                <span className="bg-[#2D6A2D] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                                    {t('currentPlan')}
                                </span>
                            )}
                        </div>
                        <p className="text-[11px] text-[#6B7280]">{periodLabel}</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-baseline gap-1">
                            <span className="text-[24px] font-bold text-[#1C1C1E]">
                                {plan.price === 0 ? (isMarathi ? 'मोफत' : isHindi ? 'मुफ्त' : 'Free') : `₹${plan.price}`}
                            </span>
                        </div>
                        {plan.originalPrice && (
                            <div className="flex items-center gap-1.5">
                                <span className="text-[12px] text-[#9CA3AF] line-through">₹{plan.originalPrice}</span>
                                <span className="text-[10px] font-bold text-[#2D6A2D] bg-[#2D6A2D]/10 px-1.5 py-0.5 rounded-full">
                                    {t('savePercent')} {plan.savePercent}%
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Features */}
                <div className="space-y-1.5">
                    {plan.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                            {f.included
                                ? <CheckCircle className="w-4 h-4 text-[#2D6A2D] flex-shrink-0" />
                                : <X className="w-4 h-4 text-[#D1D5DB] flex-shrink-0" />
                            }
                            <span className={`text-[12px] ${f.included ? 'text-[#1C1C1E]' : 'text-[#9CA3AF]'}`}>
                                {isMarathi ? f.textMr : isHindi ? f.textHi : f.text}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Selection indicator */}
                <div className={`absolute top-4 left-4 w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-[#F5A623] bg-[#F5A623]' : 'border-gray-300'}`}>
                    {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                </div>
            </motion.div>
        );
    };

    // ─── Subscription Modal ───────────────────────────────────
    const renderSubscriptionModal = () => (
        <AnimatePresence>
            {showSubscription && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
                    onClick={() => setShowSubscription(false)}
                >
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#1A3C1A] to-[#2D6A2D] p-6 pb-8 rounded-t-3xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5A623]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                            <div className="flex items-center justify-between mb-4 relative z-10">
                                <div className="flex items-center gap-2">
                                    <Crown className="w-6 h-6 text-[#FFD93D]" />
                                    <h2 className="font-bold text-[20px] text-white">{t('subscribeToPremium')}</h2>
                                </div>
                                <button onClick={() => setShowSubscription(false)} className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                                    <X className="w-4 h-4 text-white" />
                                </button>
                            </div>

                            {/* Premium features highlight */}
                            <div className="grid grid-cols-3 gap-2 relative z-10">
                                {[
                                    { icon: BookOpen, label: t('exclusiveContent') },
                                    { icon: Phone, label: t('expertConsultation') },
                                    { icon: Bell, label: t('marketPriceAlerts') },
                                ].map((f, i) => {
                                    const Icon = f.icon;
                                    return (
                                        <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-2.5 text-center border border-white/10">
                                            <Icon className="w-5 h-5 text-[#FFD93D] mx-auto mb-1" />
                                            <p className="text-[9px] text-white/80 font-medium">{f.label}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Trust badge */}
                            <div className="flex items-center justify-center gap-2 mt-4 relative z-10">
                                <Users className="w-3.5 h-3.5 text-[#FFD93D]" />
                                <span className="text-[11px] text-white/70">
                                    {t('trustedBy')} 15,000+ {t('subscribedUsers')}
                                </span>
                            </div>
                        </div>

                        {/* Plans */}
                        <div className="p-6 space-y-3">
                            <h3 className="font-bold text-[16px] text-[#1C1C1E] mb-3">{t('choosePlan')}</h3>
                            {subscriptionPlans.map(plan => renderPlanCard(plan))}
                        </div>

                        {/* Subscribe button */}
                        <div className="p-6 pt-0 space-y-3">
                            <button
                                onClick={() => selectedPlan && handleSubscribe(selectedPlan)}
                                disabled={!selectedPlan || selectedPlan === 'free' || currentPlanId === selectedPlan}
                                className={`w-full py-4 rounded-2xl font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg transition-all ${!selectedPlan || selectedPlan === 'free' || currentPlanId === selectedPlan
                                    ? 'bg-gray-200 text-gray-400 shadow-none'
                                    : 'bg-[#F5A623] text-white shadow-[#F5A623]/30'
                                    }`}
                            >
                                <Crown className="w-5 h-5" />
                                {currentPlanId === selectedPlan
                                    ? t('currentPlan')
                                    : selectedPlan === 'free'
                                        ? t('freeForever')
                                        : t('startFreeTrial')
                                }
                            </button>

                            <div className="flex items-center justify-center gap-4">
                                <div className="flex items-center gap-1 text-[#6B7280]">
                                    <Shield className="w-3.5 h-3.5" />
                                    <span className="text-[11px]">{t('cancelAnytime')}</span>
                                </div>
                                <button className="text-[11px] text-[#F5A623] font-medium underline">
                                    {t('restoreSubscription')}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    // ─── Filters Modal ────────────────────────────────────────
    const renderFiltersModal = () => (
        <AnimatePresence>
            {showFilters && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
                    onClick={() => setShowFilters(false)}>
                    <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto p-6"
                        onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-[18px] text-[#1C1C1E]">{t('filterStories')}</h3>
                            <button onClick={() => setShowFilters(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-4 h-4" /></button>
                        </div>
                        {[
                            { label: t('cropType'), items: cropTypes, selected: selectedCropType, setter: setSelectedCropType },
                            { label: t('landSize'), items: landSizes, selected: selectedLandSize, setter: setSelectedLandSize },
                            { label: t('scheme'), items: schemes, selected: selectedScheme, setter: setSelectedScheme },
                            { label: t('region'), items: regions, selected: selectedRegion, setter: setSelectedRegion },
                        ].map((section, si) => (
                            <div key={si} className="mb-5">
                                <p className="text-[13px] font-semibold text-[#1C1C1E] mb-2">{section.label}</p>
                                <div className="flex flex-wrap gap-2">
                                    {section.items.map(item => (
                                        <button key={item.key} onClick={() => section.setter(item.key)}
                                            className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-all ${section.selected === item.key ? 'bg-[#2D6A2D] text-white' : 'bg-gray-100 text-[#6B7280]'}`}>
                                            {getOptionLabel(item)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div className="flex gap-3">
                            <button onClick={clearFilters} className="flex-1 py-3 border border-gray-200 text-[#1C1C1E] rounded-2xl font-medium text-[14px]">{t('clearAll')}</button>
                            <button onClick={() => setShowFilters(false)} className="flex-1 py-3 bg-[#F5A623] text-white rounded-2xl font-bold text-[14px]">{t('applyFilters')}</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    // ─── Main Render ──────────────────────────────────────────
    return (
        <div className="min-h-screen bg-[#F7F3EE] pb-24">

            {/* ── Premium Toast ── */}
            <AnimatePresence>
                {showPremiumToast && (
                    <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }}
                        className="fixed top-4 left-4 right-4 z-[60]">
                        <div className="bg-[#2D6A2D] text-white rounded-2xl p-4 shadow-lg flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><Crown className="w-5 h-5 text-[#FFD93D]" /></div>
                            <p className="text-[13px] font-semibold flex-1">{premiumToastMsg}</p>
                            <button onClick={() => setShowPremiumToast(false)} className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center"><X className="w-3.5 h-3.5" /></button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Header ── */}
            <div className="bg-gradient-to-b from-[#1A3C1A] to-[#2D6A2D] pt-10 pb-4 px-4 sticky top-0 z-20">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => navigate('/dashboard')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white" />
                    </button>
                    <h2 className="font-semibold text-white text-[16px]">{t('communityStories')}</h2>
                    <button onClick={() => setShowSubscription(true)}
                        className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors ${isSubscribed ? 'bg-[#F5A623]/20' : 'bg-white/10 hover:bg-white/20'}`}>
                        <Crown className={`w-4 h-4 ${isSubscribed ? 'text-[#FFD93D]' : 'text-white'}`} />
                    </button>
                </div>

                {/* Search */}
                <div className="bg-white rounded-3xl p-3 shadow-sm flex items-center gap-3 border border-gray-100">
                    <Search className="w-5 h-5 text-[#6B7280] flex-shrink-0" />
                    <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                        placeholder={t('searchPlaceholder') as string}
                        className="flex-1 bg-transparent border-none outline-none text-[14px] placeholder:text-[#9CA3AF] text-[#111827]" />
                    <button onClick={() => setShowFilters(true)}
                        className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${activeFiltersCount > 0 ? 'bg-[#F5A623]' : 'bg-[#F7F3EE]'}`}>
                        <Filter className={`w-4 h-4 ${activeFiltersCount > 0 ? 'text-white' : 'text-[#6B7280]'}`} />
                        {activeFiltersCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2D6A2D] text-white text-[9px] font-bold rounded-full flex items-center justify-center">{activeFiltersCount}</span>
                        )}
                    </button>
                </div>
            </div>

            <div className="px-4 pt-4">

                {/* ── Premium Banner (non-subscribers) ── */}
                {!isSubscribed && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mb-4 rounded-3xl overflow-hidden shadow-sm"
                    >
                        <div className="bg-gradient-to-r from-[#1A3C1A] via-[#2D6A2D] to-[#1A3C1A] p-4 relative">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-[#F5A623]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="flex items-start gap-3 relative z-10">
                                <div className="w-12 h-12 rounded-2xl bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
                                    <Crown className="w-6 h-6 text-[#FFD93D]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-[15px] text-white mb-0.5">{t('unlockPremium')}</h3>
                                    <p className="text-[11px] text-white/70 leading-relaxed mb-3">
                                        {isMarathi ? 'तज्ञ सल्ला, विशेष कथा, बाजार भाव सूचना आणि बरेच काही मिळवा'
                                            : isHindi ? 'विशेषज्ञ परामर्श, विशेष कहानियां, बाजार मूल्य अलर्ट और बहुत कुछ पाएं'
                                                : 'Get expert advice, exclusive stories, market prices & more'}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <motion.button
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => setShowSubscription(true)}
                                            className="bg-[#F5A623] text-[#1C1C1E] px-4 py-2 rounded-xl font-bold text-[12px] flex items-center gap-1.5"
                                        >
                                            <Zap className="w-3.5 h-3.5" />
                                            {t('startFreeTrial')}
                                        </motion.button>
                                        <span className="text-[10px] text-white/50">{t('cancelAnytime')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Feature pills */}
                            <div className="flex gap-2 mt-3 overflow-x-auto hide-scrollbar relative z-10">
                                {[
                                    { icon: '📊', label: t('detailedAnalytics') },
                                    { icon: '🌤️', label: t('weatherForecast') },
                                    { icon: '💬', label: t('directExpertChat') },
                                    { icon: '🏆', label: t('premiumBadge') },
                                ].map((f, i) => (
                                    <div key={i} className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1.5 rounded-full whitespace-nowrap">
                                        <span className="text-[12px]">{f.icon}</span>
                                        <span className="text-[10px] text-white/80 font-medium">{f.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* ── Premium Member Badge (subscribers) ── */}
                {isSubscribed && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4 bg-gradient-to-r from-[#F5A623]/10 to-[#FFD93D]/10 border border-[#F5A623]/20 rounded-3xl p-3 flex items-center gap-3"
                    >
                        <div className="w-10 h-10 rounded-2xl bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
                            <Crown className="w-5 h-5 text-[#F5A623]" />
                        </div>
                        <div className="flex-1">
                            <p className="text-[13px] font-bold text-[#1C1C1E]">{t('premiumMember')}</p>
                            <p className="text-[10px] text-[#6B7280]">
                                {subscriptionPlans.find(p => p.id === currentPlanId)?.name || 'Pro'} {t('fullAccess')}
                            </p>
                        </div>
                        <button onClick={() => setShowSubscription(true)} className="text-[11px] font-semibold text-[#F5A623]">{t('upgrade')}</button>
                    </motion.div>
                )}

                {/* ── Stats ── */}
                <div className="grid grid-cols-4 gap-2 mb-4">
                    {[
                        { icon: Users, label: t('happyFarmers'), value: '2.5L+', color: '#2D6A2D' },
                        { icon: TrendingUp, label: t('successRate'), value: '94%', color: '#F5A623' },
                        { icon: Award, label: t('schemesAvailed'), value: '15+', color: '#60A5FA' },
                        { icon: IndianRupee, label: t('totalBenefits'), value: '₹500Cr', color: '#97BC62' },
                    ].map((stat, i) => {
                        const Icon = stat.icon;
                        return (
                            <div key={i} className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
                                <div className="w-8 h-8 rounded-full mx-auto mb-1.5 flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                                    <Icon className="w-4 h-4" style={{ color: stat.color }} />
                                </div>
                                <p className="text-[14px] font-bold text-[#1C1C1E]">{stat.value}</p>
                                <p className="text-[9px] text-[#6B7280] leading-tight">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>

                {/* ── Tabs ── */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-2 hide-scrollbar">
                    {[
                        { key: 'all' as const, label: t('allStories') },
                        { key: 'recommended' as const, label: t('recommended'), icon: Sparkles },
                        { key: 'trending' as const, label: t('trending'), icon: TrendingUp },
                        { key: 'recent' as const, label: t('recent'), icon: Clock },
                    ].map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${activeTab === tab.key ? 'bg-[#2D6A2D] text-white' : 'bg-white text-[#6B7280] border border-gray-200'}`}>
                                {Icon && <Icon className="w-3.5 h-3.5" />}{tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Recommended banner */}
                {activeTab === 'recommended' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="bg-[#97BC62]/10 border border-[#97BC62]/30 rounded-3xl p-3 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#97BC62]/20 flex items-center justify-center flex-shrink-0"><Sparkles className="w-4 h-4 text-[#2D6A2D]" /></div>
                        <p className="text-[12px] text-[#2D6A2D] font-medium">{t('basedOnProfile')}</p>
                    </motion.div>
                )}

                {/* ── Featured Stories ── */}
                {activeTab === 'all' && featuredStories.length > 0 && (
                    <div className="mb-6">
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3 flex items-center gap-2">
                            <Star className="w-4 h-4 text-[#F5A623]" />{t('featuredStories')}
                        </h2>
                        <div className="space-y-3">
                            {featuredStories.map((s, i) => renderStoryCard(s, i, true))}
                        </div>
                    </div>
                )}

                {/* ── Premium Stories Section ── */}
                {activeTab === 'all' && premiumStories.length > 0 && (
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-bold text-[16px] text-[#1C1C1E] flex items-center gap-2">
                                <Crown className="w-4 h-4 text-[#F5A623]" />{t('premiumStories')}
                            </h2>
                            {!isSubscribed && (
                                <button onClick={() => setShowSubscription(true)} className="text-[11px] font-semibold text-[#F5A623] flex items-center gap-1">
                                    <Lock className="w-3 h-3" />{t('unlockPremium')}
                                </button>
                            )}
                        </div>
                        <div className="space-y-3">
                            {premiumStories.map((s, i) => renderStoryCard(s, i))}
                        </div>
                    </div>
                )}

                {/* ── Case Studies ── */}
                {activeTab === 'all' && (
                    <div className="mb-6">
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-[#2D6A2D]" />{t('caseStudies')}
                        </h2>
                        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar snap-x snap-mandatory">
                            {caseStudiesData.map(cs => renderCaseStudyCard(cs))}
                        </div>
                    </div>
                )}

                {/* ── Video Testimonials ── */}
                {activeTab === 'all' && (
                    <div className="mb-6">
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3 flex items-center gap-2">
                            <Video className="w-4 h-4 text-[#F5A623]" />{t('videoTestimonials')}
                        </h2>
                        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar snap-x snap-mandatory">
                            {videoTestimonialsData.map(v => renderVideoCard(v))}
                        </div>
                    </div>
                )}

                {/* ── Scheme Benefits ── */}
                {activeTab === 'all' && (
                    <div className="mb-6">
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#97BC62]" />{t('schemeBenefits')}
                        </h2>
                        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar snap-x snap-mandatory">
                            {schemeBenefitsData.map(b => renderSchemeBenefitCard(b))}
                        </div>
                    </div>
                )}

                {/* ── Why Premium Section ── */}
                {!isSubscribed && activeTab === 'all' && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-6 bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
                    >
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-[#F5A623]" />{t('whyPremium')}
                        </h2>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: '👨‍🌾', title: t('expertConsultation'), desc: isMarathi ? 'तज्ञ शेती सल्ला' : isHindi ? 'विशेषज्ञ कृषि सलाह' : 'Expert farming advice' },
                                { icon: '📈', title: t('marketPriceAlerts'), desc: isMarathi ? 'रिअल-टाइम बाजार भाव' : isHindi ? 'रियल-टाइम बाजार मूल्य' : 'Real-time market prices' },
                                { icon: '🌤️', title: t('weatherForecast'), desc: isMarathi ? '7-दिवस हवामान अंदाज' : isHindi ? '7-दिन मौसम पूर्वानुमान' : '7-day weather forecast' },
                                { icon: '📋', title: t('cropAdvisory'), desc: isMarathi ? 'वैयक्तिक पीक योजना' : isHindi ? 'व्यक्तिगत फसल योजना' : 'Personalized crop plan' },
                                { icon: '🏛️', title: t('govSchemeAlerts'), desc: isMarathi ? 'नवीन योजना सूचना' : isHindi ? 'नई योजना अलर्ट' : 'New scheme alerts' },
                                { icon: '🚫', title: t('adFreeExperience'), desc: isMarathi ? 'कोणतीही जाहिरात नाही' : isHindi ? 'कोई विज्ञापन नहीं' : 'No advertisements' },
                            ].map((item, i) => (
                                <div key={i} className="bg-[#F7F3EE] rounded-2xl p-3 flex items-start gap-2.5">
                                    <span className="text-[20px]">{item.icon}</span>
                                    <div>
                                        <p className="text-[12px] font-semibold text-[#1C1C1E]">{item.title}</p>
                                        <p className="text-[10px] text-[#6B7280]">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setShowSubscription(true)}
                            className="w-full mt-4 py-3 bg-[#F5A623] text-white rounded-2xl font-bold text-[14px] flex items-center justify-center gap-2 shadow-lg shadow-[#F5A623]/30">
                            <Crown className="w-5 h-5" />{t('subscribeToPremium')}
                        </button>
                    </motion.div>
                )}

                {/* ── All Stories ── */}
                <div className="mb-6">
                    {activeTab !== 'all' && (
                        <h2 className="font-bold text-[16px] text-[#1C1C1E] mb-3">
                            {activeTab === 'recommended' ? t('recommendedForYou') : activeTab === 'trending' ? t('trending') : t('recent')}
                        </h2>
                    )}
                    {filteredStories.length === 0 ? (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
                            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center"><Search className="w-8 h-8 text-gray-300" /></div>
                            <p className="text-[14px] text-[#1C1C1E] font-semibold mb-1">{t('noStoriesFound')}</p>
                            <p className="text-[12px] text-[#6B7280] mb-4">{t('tryDifferentFilters')}</p>
                            <button onClick={clearFilters} className="bg-[#2D6A2D] text-white px-6 py-2.5 rounded-2xl text-[13px] font-semibold">{t('clearAll')}</button>
                        </motion.div>
                    ) : (
                        <div className="space-y-3">
                            {filteredStories.filter(s => !s.isPremium && !s.isFeatured).map((s, i) => renderStoryCard(s, i))}
                        </div>
                    )}
                </div>

                {/* ── Share Story CTA ── */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-[#1A3C1A] to-[#2D6A2D] rounded-3xl p-5 mb-4 text-center">
                    <div className="w-14 h-14 bg-white/15 rounded-full mx-auto mb-3 flex items-center justify-center"><Mic className="w-7 h-7 text-white" /></div>
                    <h3 className="font-bold text-[18px] text-white mb-1">{t('shareYourStory')}</h3>
                    <p className="text-[12px] text-white/70 mb-4">{t('inspireOthers')}</p>
                    <button className="bg-[#F5A623] text-[#1C1C1E] px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center justify-center gap-2 mx-auto">
                        <Plus className="w-4 h-4" />{t('shareYourStory')}
                    </button>
                </motion.div>

                {/* ── Info footer ── */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="bg-[#F0F7F0] rounded-3xl p-4 flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#2D6A2D]/10 flex items-center justify-center flex-shrink-0"><span className="text-[16px]">ℹ️</span></div>
                    <p className="text-[12px] text-[#6B7280] leading-relaxed">{t('helplineInfo')}</p>
                </motion.div>
            </div>

            <BottomNav />
            {renderFiltersModal()}
            {renderSubscriptionModal()}

            <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
            `}</style>
        </div>
    );
}

