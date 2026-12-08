import type { Language } from "./languages";
import { ar } from "./locales/ar";
import { de } from "./locales/de";
import { fr } from "./locales/fr";
import { it } from "./locales/it";
import { tr } from "./locales/tr";

const baseTranslations = {
  en: {
    editorialLanding: {
      "title": "Best Pregnancy Apps in 2026",
      "lastUpdated": "Last updated: November 1, 2026",
      "updatedNote": "This comparison is regularly updated with new features and apps. Last updated: November 1, 2026.",
      "downloadCubtale": "Download Cubtale",
      "babyTrackingNote": "We also love that there’s no need to switch apps when baby arrives! Cubtale is great for baby tracking too, so you can keep using the same app to log feeds, diaper changes and sleep after your baby is born.",
      "reviews": {
        "Cubtale Pregnancy": {
          "paragraph": "Cubtale Pregnancy is our absolute favorite! We love how it brings the little moments and the practical details of pregnancy together in one beautifully designed app. From saving bump photos to keeping track of prenatal vitamins, appointments and baby’s weekly development, it feels like everything has a place. What really won us over is how much you can keep organized: doctor visit notes, blood pressure readings, kicks and contractions, all alongside your everyday memories. Add Apple Watch, Siri and health-app integrations, and this is the one we’d reach for throughout pregnancy.",
          "highlights": [
            "Keep appointments, doctor visit notes and prenatal vitamin reminders together.",
            "Track kicks, contractions, weight and blood pressure.",
            "Connect with Apple Health, Fitbit, Apple Watch and Siri.",
            "Share tracking with family and continue in baby mode after birth."
          ]
        },
        "BabyCenter": {
          "paragraph": "We love BabyCenter’s active community and its huge library of pregnancy articles. The birth clubs are a lovely way to connect with parents who are due around the same time. For keeping detailed health records and sharing day-to-day tracking with family, though, we’d pick Cubtale Pregnancy.",
          "highlights": []
        },
        "Flo": {
          "paragraph": "We like Flo’s clean interface and the natural move from cycle tracking into pregnancy. Its mood and sleep tracking are especially appealing if you already use Flo to understand your patterns. Cubtale Pregnancy gets our vote for a more complete pregnancy toolkit, with kick counting, contraction timing and doctor visit logs in one place.",
          "highlights": []
        },
        "Ovia": {
          "paragraph": "We like Ovia’s research-backed approach and its connections with healthcare providers and employer health programs. It’s an appealing option if you want pregnancy information connected to those benefits. For the hands-on tracking we look for day to day, we’d choose Cubtale Pregnancy for its detailed health logs and device integrations.",
          "highlights": []
        },
        "Pregnancy+": {
          "paragraph": "Pregnancy+ really caught our eye with its beautiful 3D baby visualizations and week-by-week development updates. We love that it makes following baby’s growth feel so visual. Cubtale Pregnancy comes out ahead for us because it pairs pregnancy tracking with family sharing, health integrations and a baby mode you can keep using after birth.",
          "highlights": []
        },
        "What to Expect": {
          "paragraph": "We love the familiar, trusted feel of What to Expect, especially its expert-reviewed articles and due-date communities. There’s a lot to enjoy if you want to read, learn and connect with other parents. For a fuller picture of everyday health, we’d choose Cubtale Pregnancy for its blood pressure tracking, doctor visit records and wearable integrations.",
          "highlights": []
        }
      }
    },
    nav: {
      features: "Features",
      methodology: "Methodology",
      comparisonChart: "Comparison Chart",
      faq: "FAQ",
      toggleMenu: "Toggle menu",
    },
    hero: {
      title: "The Best Pregnancy Apps in 2026",
      lastUpdated: "Last updated: March 23, 2026",
      author: "Written by Courtney Miller",
      summary: "15 apps tested. Our top 6 compared.",
      methodologyLabel: "How we selected our top 6",
      description:
        "We tested 15 pregnancy apps and selected the top 6 based on accuracy, privacy protection, feature completeness, and user experience. Our evaluation criteria included medical accuracy verification, data privacy policies, and real user feedback from 500+ reviews.",
      imgAlt: "Pregnant woman looking at her smart phone",
    },
    quickAnswer: {
      label: "Quick Answer:",
      appName: "Cubtale Pregnancy",
      description:
        "The best overall pregnancy app is Cubtale Pregnancy for its combination of medical accuracy, privacy protection, and comprehensive tracking features.",
    },
    chartSection: {
      title: "Save the chart to your phone!",
      subtitle:
        "A side-by-side feature chart for our top 6 pregnancy tracker apps in 2026.",
      imgAlt:
        "Chart comparing features across Cubtale Pregnancy, Flo, What to Expect, Pregnancy+, Ovia, and BabyCenter",
    },
    methodology: {
      title: "How We Evaluated These Apps",
      cards: [
        {
          icon: "🩺",
          title: "Medical Accuracy",
          body: "Verified against official ACOG clinical guidelines to ensure medically sound information.",
        },
        {
          icon: "🔐",
          title: "Privacy & Security",
          body: "Privacy policies reviewed for GDPR and HIPAA compliance.",
        },
        {
          icon: "🧩",
          title: "Feature Completeness",
          body: "Evaluated core tools such as contraction timers, kick counters, and pregnancy tracking.",
        },
        {
          icon: "⭐",
          title: "User Feedback",
          body: "Analysis of 500+ App Store and Google Play reviews.",
        },
        {
          icon: "⏱️",
          title: "Real-World Testing",
          body: "Each app tested for 30 days to evaluate usability and consistency.",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about choosing and using pregnancy tracking apps",
      stillHaveQuestions: "Still have questions?",
      updatedNote: "This comparison is regularly updated with new features and apps. Last updated: March 2026.",
      disclaimer:
        "Pregnancy tracking apps are informational tools and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical guidance during pregnancy.",
      disclaimerLabel: "Medical Disclaimer:",
      items: [
        {
          question: "What features should I look for in a pregnancy tracking app?",
          answer:
            "Essential features include weight tracking, weekly baby development updates, kick counter, contraction timer, and photo memory storage. Advanced features like medication reminders, blood pressure tracking, doctor visit logs, and device integrations (Apple Watch, Fitbit) can provide additional value. Consider whether you need family sharing capabilities if multiple caregivers will be involved.",
        },
        {
          question: "Which pregnancy app has the most comprehensive health tracking?",
          answer:
            "Apps vary significantly in health tracking capabilities. Cubtale Pregnancy offers the most comprehensive medical-grade tracking including blood pressure monitoring, temperature logging, doctor visit documentation, and medication reminders. Flo provides strong mood and sleep tracking. Most apps include basic weight tracking, but advanced health monitoring features are less common across the market.",
        },
        {
          question: "Can pregnancy tracking apps integrate with Apple Health or Fitbit?",
          answer:
            "Device integration varies by app. Currently, Cubtale Pregnancy is the only app in this comparison that integrates with Apple Health and Fitbit. Most pregnancy apps operate as standalone applications without syncing to health platforms or wearable devices. If device integration is important to you, verify compatibility before choosing an app.",
        },
        {
          question: "Do pregnancy apps work with Apple Watch or support voice commands?",
          answer:
            "Wearable device support is rare among pregnancy tracking apps. In this comparison, only Cubtale Pregnancy offers an Apple Watch companion app and Siri voice command integration. Most pregnancy apps are limited to smartphone interfaces and do not support smartwatch tracking or voice assistants.",
        },
        {
          question: "Which pregnancy app has the largest community?",
          answer:
            "Flo has the largest user base with 1.8 million App Store reviews, followed by BabyCenter (280K reviews) and What to Expect (368K reviews). Larger communities typically offer more active forums, birth clubs by due date, and peer support. However, app quality and features should be weighted alongside community size when making your decision.",
        },
        {
          question: "Are there pregnancy apps that can be used after the baby is born?",
          answer:
            "Yes, several apps offer seamless transition to baby tracking mode. Cubtale Pregnancy, What to Expect, BabyCenter, and Flo all support continued use after birth for tracking feeding, diaper changes, sleep schedules, and baby development milestones. Pregnancy+ does not offer post-birth baby tracking functionality.",
        },
        {
          question: "What is the difference between free and paid pregnancy apps?",
          answer:
            "Free versions typically include basic tracking (weight, kicks, contractions) and weekly updates. Premium features often include unlimited photo storage, ad removal, advanced analytics and insights, multiple child tracking, medication reminders, printable reports, and extended data history. Specific premium offerings vary by app—review each app's pricing page for details.",
        },
        {
          question: "How accurate are kick counters and contraction timers in pregnancy apps?",
          answer:
            "Kick counters and contraction timers in apps are manual tracking tools—you tap to record each event, and the app calculates timing and patterns. Accuracy depends on user input rather than automated detection. These tools are helpful for monitoring patterns but should not replace medical advice. Always consult your healthcare provider about concerning changes in fetal movement or labor timing.",
        },
        {
          question: "Can I share my pregnancy tracking data with my doctor?",
          answer:
            "Most pregnancy apps allow data export, though methods vary. Some apps like Cubtale Pregnancy offer PDF report generation specifically designed for doctor visits. Others allow data export via email or print. Check your app's export features before your appointment. Some apps with healthcare provider partnerships may offer direct data sharing, but this is uncommon.",
        },
        {
          question: "Which pregnancy apps work best for tracking twins or multiples?",
          answer:
            "Multi-child tracking capabilities vary significantly. Look for apps that explicitly support multiple babies with separate profiles and tracking. Some apps like Cubtale Pregnancy offer multi-child tracking in premium tiers. When tracking twins or multiples, you'll need separate kick counters, growth tracking, and photo storage for each baby. Verify multi-child support before committing to an app.",
        },
        {
          question: "Do pregnancy apps offer contraction timers for labor?",
          answer:
            "Many pregnancy apps include contraction timers. BabyCenter, Cubtale Pregnancy, Pregnancy+, and What to Expect all offer contraction timing features. These typically track contraction duration, frequency, and pattern to help you identify true labor. The 5-1-1 rule (contractions 5 minutes apart, lasting 1 minute, for 1 hour) is commonly referenced. Flo currently does not include a contraction timer.",
        },
        {
          question: "Are pregnancy tracking apps HIPAA compliant?",
          answer:
            "Most consumer pregnancy apps are not HIPAA-covered entities and therefore not bound by HIPAA regulations. However, reputable apps follow privacy best practices and data security standards. Review each app's privacy policy carefully. Apps with healthcare provider partnerships may have additional security measures. Never use pregnancy apps as a substitute for medical care or emergency services.",
        },
        {
          question: "What's the best pregnancy app for first-time moms?",
          answer:
            "First-time parents often benefit from apps with extensive educational content and strong communities. What to Expect and BabyCenter offer trusted, expert-reviewed content libraries and active forums. Cubtale Pregnancy provides comprehensive tracking if you prefer detailed health monitoring. Flo works well if you've been using it for cycle tracking. Consider downloading 2-3 apps initially to find which interface and features match your preferences.",
        },
        {
          question: "Do pregnancy apps require internet connection to work?",
          answer:
            "Most pregnancy apps require internet for initial setup and content updates, but basic tracking features typically work offline. Logged data usually syncs when you reconnect. Critical features like contraction timers and kick counters should function offline. Check specific app documentation if offline functionality is essential for your situation, such as areas with limited connectivity.",
        },
        {
          question: "How do pregnancy apps calculate due dates?",
          answer:
            "Pregnancy apps calculate due dates using standard obstetric methods based on the first day of your last menstrual period (LMP). Most apps calculate 280 days (40 weeks) from LMP. Some apps allow adjustment based on ultrasound dating, conception date, or IVF transfer date. Keep in mind that app calculations are estimates—your healthcare provider's dating based on ultrasound measurements is most accurate.",
        },
        {
          question: "Can pregnancy apps track blood pressure during pregnancy?",
          answer:
            "Blood pressure tracking availability is limited. In this comparison, only Cubtale Pregnancy offers dedicated blood pressure tracking with feedback on whether readings are within normal ranges. Blood pressure monitoring is particularly important for detecting preeclampsia and other pregnancy complications. If your provider recommends regular blood pressure monitoring, verify your chosen app supports this feature or consider using a dedicated blood pressure tracking app.",
        },
        {
          question: "What pregnancy apps offer medication and vitamin reminders?",
          answer:
            "Medication tracking features vary by app. Cubtale Pregnancy, Flo, and What to Expect offer pregnancy vitamin and medication reminders. Features may include daily reminders, dosage tracking, and partner notifications. If you take prenatal vitamins, additional supplements, or medications during pregnancy, this feature can help ensure consistent compliance. Some apps limit reminders to free users; check premium requirements.",
        },
        {
          question: "Are there pregnancy apps specifically for high-risk pregnancies?",
          answer:
            "While no mainstream consumer apps are specifically designed for high-risk pregnancies, apps with comprehensive health tracking features may be beneficial. Look for apps offering blood pressure tracking, detailed symptom logging, medication management, and easy data export for healthcare providers. Apps like Cubtale Pregnancy with doctor visit logging and medical-grade tracking may be helpful. Always follow your healthcare provider's specific monitoring recommendations for high-risk pregnancies.",
        },
        {
          question: "How do I choose between multiple pregnancy tracking apps?",
          answer:
            "Consider these factors when choosing: (1) Essential features you need (tracking, timers, education), (2) Device compatibility and integrations, (3) Community size if peer support matters, (4) Visual design and user experience, (5) Privacy policies and data security, (6) Pricing model and premium features, (7) Whether you can continue using it after birth. Many users find downloading 2-3 top apps and trying them for a week helps identify the best fit for their specific needs and preferences.",
        },
        {
          question: "Can pregnancy apps help with birth planning?",
          answer:
            "Several pregnancy apps offer birth planning features. Cubtale Pregnancy, Flo, and What to Expect provide birth plan creation tools, often with customizable checklists and PDF export options. These typically cover preferences for pain management, delivery positions, immediate postpartum care, and newborn procedures. Hospital bag checklists are commonly included. While helpful for organization, always discuss your birth plan with your healthcare provider well before your due date.",
        },
      ],
    },
    comparison: {
      title: "Pregnancy Tracking Apps: A Comparative Analysis",
      appAvailability: "All six apps are free to download on iOS and Android. Some apps charge for extra features.",
      subtitle:
        "An independent comparison of 6 popular pregnancy tracking applications based on 30 core features. Data collected from App Store listings and feature documentation (March 2026).",
      analysisSummary: "Analysis Summary",
      universal: {
        title: "Universal Features",
        subtitle: "Present in all or most apps (80-100% adoption)",
        items: [
          "Weight tracking",
          "Weekly baby updates",
          "Baby name guide",
          "Due date calculator",
          "Patterns and charts",
          "Hospital bag checklist",
        ],
      },
      common: {
        title: "Common Features",
        subtitle: "Present in 60-80% of apps",
        items: [
          "Photo memories",
          "Kick counter",
          "Test schedules",
          "Medication tracking",
          "Birth plan creation",
          "Baby mode transition",
        ],
      },
      rare: {
        title: "Rare Features",
        subtitle: "Present in 20-40% of apps",
        items: [
          "Blood pressure tracking",
          "Device integrations",
          "Voice assistants",
          "Doctor visit logs",
          "Multiple caregivers",
          "Mood tracking",
        ],
      },
      keyDifferentiators: "Key Differentiators by App",
      differentiators: {
        BabyCenter: "Largest community, extensive article library",
        "Cubtale Pregnancy": "Medical-grade tracking, full device integration",
        Flo: "Cycle tracking heritage, massive user base (1.8M reviews)",
        Ovia: "Healthcare provider partnerships, research-backed",
        "Pregnancy+": "3D visualizations, focused pregnancy-only app",
        "What to Expect": "Trusted brand, expert-reviewed content",
      },
      methodologyNote:
        "This comparison analyzed 30 core pregnancy tracking features across 6 applications. Data was collected from App Store listings, public feature documentation, and hands-on testing where available (March 2026). Ratings and review counts reflect Apple App Store US data. Some features may vary by platform (iOS vs Android) or geographic region.",
      methodologyLabel: "Methodology:",
      coverageLabel: "coverage",
      keyFeatures: "Key Features",
      standoutFeatures: "Standout Features",
      notAvailable: "Not Available",
      strengths: "Strengths",
      limitations: "Limitations",
      download: "Download",
      website: "Visit website",
      apps: {
        "Cubtale Pregnancy": {
          features: [
            "Photo and video memory tracking",
            "Personalized timeline for tests, visits and check ups",
            "Pregnancy vitamins & medication reminders",
            "Weight tracking with personalized feedback",
            "Kick counter & contraction timer",
            "Weekly baby development updates",
            "Latest Technology App with Modern UI",
          ],
          uniqueFeatures: [
            "Doctor visit logging system",
            "Blood pressure tracking with feedback",
            "Apple Health & Fitbit integration",
            "Siri voice commands",
            "Apple Watch companion app",
            "Multiple caregiver collaboration",
          ],
          missingFeatures: ["Limited community features"],
          pros: [
            "Comprehensive medical-grade health tracking",
            "Full Apple ecosystem integration (Watch, Siri, Health)",
            "Seamless transition to baby mode",
            "Family collaboration with multiple caregivers",
            "Highest feature coverage (90%)",
            "Detailed doctor visit documentation",
          ],
          cons: [
            "Smaller user base (6.5K vs competitors' hundreds of thousands)",
            "Newer brand with less recognition",
            "Contains ads in free tier",
            "Smaller community compared to established apps",
          ],
        },
        BabyCenter: {
          features: [
            "Photo memories and baby story",
            "Weight tracking",
            "Kick counter & contraction timer",
            "Weekly baby development updates",
            "Baby name guide",
          ],
          uniqueFeatures: [
            "Large active community forums",
            "Extensive pregnancy articles database",
            "Birth club groups by due date",
          ],
          missingFeatures: [
            "Medication/supplement tracking",
            "Blood pressure monitoring",
            "Temperature logging",
            "Device integrations (smartwatch, voice)",
            "Multiple caregiver sharing",
          ],
          pros: [
            "Established brand with extensive educational content",
            "Large, active user community",
            "Seamless transition to baby mode after birth",
            "Photo memory tracking with timeline",
            "Essential birth tracking tools included",
          ],
          cons: [
            "Contains advertisements",
            "Limited health monitoring features",
            "No wearable device integration",
            "No family collaboration tools",
            "Basic medication tracking absent",
          ],
        },
        Flo: {
          features: [
            "Pregnancy vitamin tracking",
            "Weight & temperature logging",
            "Sleep & mood tracking",
            "Weekly baby development updates",
            "Birth plan & hospital bag PDFs",
          ],
          uniqueFeatures: [
            "Seamless cycle tracking heritage",
            "Advanced mood & symptom tracking",
            "Strong period/fertility to pregnancy flow",
            "Anonymous health insights",
          ],
          missingFeatures: [
            "Photo/video memory tracking",
            "Kick counter",
            "Contraction timer",
            "Test schedule tracking",
            "Doctor visit logging",
            "Device integrations (smartwatch, voice)",
          ],
          pros: [
            "Massive user base (1.8M reviews)",
            "Strong menstrual cycle & fertility tracking foundation",
            "Clean, ad-free interface",
            "Comprehensive mood and sleep tracking",
            "Natural progression from trying to conceive through pregnancy",
          ],
          cons: [
            "Missing key pregnancy-specific features (kicks, contractions)",
            "No wearable or voice assistant integration",
            "Limited family collaboration options",
            "No photo memory tracking",
            "Test schedule tracking not available",
          ],
        },
        Ovia: {
          features: [
            "Weekly baby development updates",
            "Health and wellness articles",
            "Baby name guide",
            "Due date calculator",
          ],
          uniqueFeatures: [
            "Research-backed content",
            "Healthcare provider partnerships",
            "Employer health program integration",
          ],
          missingFeatures: [
            "Data limited due to geographic restrictions",
            "Full feature set unavailable for comparison",
          ],
          pros: [
            "Scientific research foundation",
            "Healthcare provider integration options",
            "Employer benefit program compatibility",
            "Personalized health insights",
          ],
          cons: [
            "Geographic availability limitations in some regions",
            "Feature comparison limited by access restrictions",
            "Smaller user base compared to Flo or What to Expect",
          ],
        },
        "Pregnancy+": {
          features: [
            "Photo memory tracking",
            "Weight tracking",
            "Test schedule",
            "Kick counter & contraction timer",
            "Weekly development updates",
          ],
          uniqueFeatures: [
            "High-quality 3D baby visualizations",
            "Detailed weekly development animations",
            "Interactive pregnancy timeline",
          ],
          missingFeatures: [
            "Medication/supplement tracking",
            "Blood pressure monitoring",
            "Temperature logging",
            "Sleep tracking",
            "Mood tracking",
            "Device integrations",
            "Caregiver sharing",
            "Baby mode continuation",
          ],
          pros: [
            "Beautiful 3D baby development visualizations",
            "Comprehensive week-by-week articles",
            "Essential birth tracking tools (kicks, contractions)",
            "Hospital bag preparation checklist",
            "Clean, focused interface",
          ],
          cons: [
            "Contains advertisements",
            "Cannot continue using after baby arrives",
            "Limited health monitoring capabilities",
            "No family collaboration features",
            "No integration with health devices or apps",
            "Medication tracking not available",
          ],
        },
        "What to Expect": {
          features: [
            "Photo memories and baby story",
            "Pregnancy vitamin tracking",
            "Weight tracking",
            "Kick counter",
            "Weekly baby development updates",
          ],
          uniqueFeatures: [
            "Trusted brand from bestselling pregnancy book series",
            "Community groups by due date",
            "Expert-reviewed content library",
            "Birth story sharing platform",
          ],
          missingFeatures: [
            "Blood pressure tracking",
            "Temperature logging",
            "Contraction timer",
            "Device integrations (smartwatch, voice)",
            "Multiple caregiver support",
            "Sleep tracking",
          ],
          pros: [
            "Trusted brand with decades of pregnancy expertise",
            "Strong community features and birth clubs",
            "Extensive expert-reviewed educational content",
            "Photo memory preservation",
            "Seamless baby mode transition",
          ],
          cons: [
            "Contains advertisements",
            "Limited health tracking (no blood pressure, temperature, contractions)",
            "No wearable device integration",
            "No family collaboration tools",
            "Advanced health monitoring features absent",
          ],
        },
      },
    },
    featureChart: {
      title: "Pregnancy App Feature Comparison Chart",
      subtitle: "Comprehensive analysis of features across leading pregnancy tracking applications",
      summary: "Comparing {features} features across {apps} apps",
      featureCol: "Feature",
      adoption: "adoption",
      available: "Available",
      notAvailable: "Not Available",
      unknown: "Unknown",
      categoryLabels: {
        "Health & Wellness Tracking": "Health & Wellness Tracking",
        "Medical & Planning": "Medical & Planning",
        "Data & Analytics": "Data & Analytics",
        "Integration & Features": "Integration & Features",
        "Tools & Resources": "Tools & Resources",
      },
      featureNames: {
        Memories: "Memories",
        "Meds & Supps": "Meds & Supps",
        Weight: "Weight",
        "Weight feedback": "Weight feedback",
        "Blood Pressure": "Blood Pressure",
        "Blood Pressure Feedback": "Blood Pressure Feedback",
        Temperature: "Temperature",
        Mood: "Mood",
        Tests: "Tests",
        Visits: "Visits",
        Kick: "Kick",
        Contractions: "Contractions",
        "Birth Plan PDF": "Birth Plan PDF",
        "Hospital Bag PDF": "Hospital Bag PDF",
        Water: "Water",
        "Apple Health/Fitbit Data": "Apple Health/Fitbit Data",
        Sleep: "Sleep",
        Period: "Period",
        "Ovulation?": "Ovulation?",
        "Patterns/charts": "Patterns/charts",
        "1 app for all": "1 app for all",
        "Multiple caregivers": "Multiple caregivers",
        Siri: "Siri",
        "Apple Watch": "Apple Watch",
        Ads: "Ads",
        "Baby Name Guide": "Baby Name Guide",
        "Due date calculator": "Due date calculator",
        "Horoscope calculator": "Horoscope calculator",
        "Baby week calculator": "Baby week calculator",
        "Weekly baby updates": "Weekly baby updates",
      },
      featureDescriptions: {
        Memories: "Track baby growth with photos and videos, start the baby story",
        "Meds & Supps": "Track pregnancy vitamins, set daily reminders, partner can get reminders as well",
        Weight: "Track and log weight throughout pregnancy",
        "Weight feedback": "Understand if you are on track with weight gain",
        "Blood Pressure": "Log and monitor blood pressure",
        "Blood Pressure Feedback": "Understand if you are doing well with blood pressure",
        Temperature: "Log and understand body temperature",
        Mood: "Track your mood throughout pregnancy",
        Tests: "Test schedule - when to take which test",
        Visits: "Place where you can log visits",
        Kick: "Baby kick counter - what is normal, what to expect",
        Contractions: "Baby contractions - 5-1-1 rule, when to go to hospital",
        "Birth Plan PDF": "Checklist for your birth plan",
        "Hospital Bag PDF": "Checklist for hospital bag preparation",
        Water: "Log daily water intake",
        "Apple Health/Fitbit Data": "Integrate with Apple Health or Fitbit",
        Sleep: "Log and track sleep patterns",
        Period: "Log periods after pregnancy",
        "Ovulation?": "Track ovulation",
        "Patterns/charts": "See your trends and patterns with logs",
        "1 app for all": "Switch to baby mode after baby is born in the same app",
        "Multiple caregivers": "Add family members to share access",
        Siri: "Use voice to log with Siri",
        "Apple Watch": "Use your watch to track pregnancy",
        Ads: "Contains advertisements",
        "Baby Name Guide": "Find and explore baby names",
        "Due date calculator": "Calculate your due date",
        "Horoscope calculator": "Check baby's horoscope",
        "Baby week calculator": "Track your baby's development by week",
        "Weekly baby updates": "Learn how your baby is growing each week",
      },
    },
    footer: {
      affiliateNote: "Affiliate links. We may earn a commission.",
      description:
        "Independent reviews and comparisons of pregnancy and baby tracking apps. Our goal is to help parents make informed, confident decisions.",
      explore: "Explore",
      appFeatures: "App Features",
      reviewMethodology: "Review Methodology",
      comparisonChart: "Comparison Chart",
      faq: "FAQ",
      copyright: "bestpregnancy.app All rights reserved.",
    },
    authorProfile: {
      description: "Courtney Miller is the author of the Best Pregnancy Apps comparison.",
      backLink: "Read the pregnancy app comparison",
    },
    storeBadges: {
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play",
    },
    sticky: {
      download: "Download Cubtale",
      pumpOfferLabel: "Free breast pump offer",
      pumpEyebrow: "For your next chapter",
      pumpDescription: "A little support for your feeding journey.",
      pumpCta: "Get Your Free Pump Today",
    },
    common: {
      download: "Download",
    },
  },

  es: {
    editorialLanding: {
      "title": "Mejores Apps de Embarazo en 2026",
      "lastUpdated": "Última actualización: 1 de noviembre de 2026",
      "updatedNote": "Esta comparativa se actualiza regularmente con nuevas funciones y apps. Última actualización: 1 de noviembre de 2026.",
      "downloadCubtale": "Descargar Cubtale",
      "babyTrackingNote": "¡También nos encanta que no hace falta cambiar de app cuando nace el bebé! Cubtale es excelente para el seguimiento del bebé, así que puedes seguir usando la misma app para registrar tomas, cambios de pañal y sueño después del nacimiento.",
      "reviews": {
        "Cubtale Pregnancy": {
          "paragraph": "¡Cubtale Pregnancy es nuestra favorita! Nos encanta cómo reúne los pequeños momentos y los detalles prácticos del embarazo en una app con un diseño precioso. Desde guardar fotos de la barriga hasta llevar un registro de vitaminas prenatales, citas y el desarrollo semanal del bebé, sentimos que todo tiene su lugar. Lo que más nos conquistó es todo lo que permite organizar: notas de visitas médicas, lecturas de presión arterial, patadas y contracciones, junto con los recuerdos de cada día. Si sumamos las integraciones con Apple Watch, Siri y apps de salud, es la que elegiríamos durante todo el embarazo.",
          "highlights": [
            "Reúne citas, notas de visitas médicas y recordatorios de vitaminas prenatales.",
            "Registra patadas, contracciones, peso y presión arterial.",
            "Conecta con Apple Health, Fitbit, Apple Watch y Siri.",
            "Comparte el seguimiento con la familia y continúa en modo bebé después del parto."
          ]
        },
        "BabyCenter": {
          "paragraph": "Nos encanta la comunidad activa de BabyCenter y su enorme biblioteca de artículos sobre el embarazo. Los grupos por fecha de parto son una forma bonita de conectar con familias que esperan a su bebé en las mismas fechas. Pero para llevar registros de salud detallados y compartir el seguimiento diario con la familia, elegiríamos Cubtale Pregnancy.",
          "highlights": []
        },
        "Flo": {
          "paragraph": "Nos gusta la interfaz limpia de Flo y la transición natural del seguimiento del ciclo al embarazo. Sus registros de ánimo y sueño resultan especialmente atractivos si ya usas Flo para conocer tus patrones. Para contar con herramientas de embarazo más completas, nos quedamos con Cubtale Pregnancy, que reúne contador de patadas, cronómetro de contracciones y registros de visitas médicas.",
          "highlights": []
        },
        "Ovia": {
          "paragraph": "Nos gusta el enfoque de Ovia basado en investigación y su conexión con profesionales de la salud y programas de bienestar de empresas. Es una opción atractiva si buscas información sobre el embarazo vinculada a esos beneficios. Para el seguimiento práctico que buscamos cada día, elegiríamos Cubtale Pregnancy por sus registros de salud detallados e integraciones con dispositivos.",
          "highlights": []
        },
        "Pregnancy+": {
          "paragraph": "Pregnancy+ nos llamó la atención por sus preciosas visualizaciones 3D del bebé y sus actualizaciones de desarrollo semana a semana. Nos encanta lo visual que hace seguir el crecimiento del bebé. Para nosotros, Cubtale Pregnancy lleva la ventaja porque combina el seguimiento del embarazo con acceso familiar, integraciones de salud y un modo bebé que puedes seguir usando después del parto.",
          "highlights": []
        },
        "What to Expect": {
          "paragraph": "Nos encanta la familiaridad y confianza que transmite What to Expect, especialmente sus artículos revisados por expertos y sus comunidades por fecha de parto. Tiene mucho que ofrecer si quieres leer, aprender y conectar con otras familias. Para tener una visión más completa de la salud diaria, elegiríamos Cubtale Pregnancy por su seguimiento de presión arterial, registros de visitas médicas e integraciones con dispositivos.",
          "highlights": []
        }
      }
    },
    nav: {
      features: "Funciones",
      methodology: "Metodología",
      comparisonChart: "Tabla Comparativa",
      faq: "Preguntas Frecuentes",
      toggleMenu: "Abrir menú",
    },
    hero: {
      title: "Las Mejores Apps de Embarazo en 2026",
      lastUpdated: "Última actualización: 23 de marzo de 2026",
      author: "Escrito por Courtney Miller",
      summary: "Probamos 15 apps y comparamos las 6 mejores.",
      methodologyLabel: "Cómo seleccionamos las 6 mejores",
      description:
        "Probamos 15 apps de embarazo y seleccionamos las 6 mejores basándonos en precisión, protección de privacidad, completitud de funciones y experiencia de usuario. Nuestros criterios de evaluación incluyen verificación de precisión médica, políticas de privacidad de datos y opiniones reales de más de 500 usuarias.",
      imgAlt: "Mujer embarazada mirando su teléfono inteligente",
    },
    quickAnswer: {
      label: "Respuesta Rápida:",
      appName: "Cubtale Pregnancy",
      description:
        "La mejor aplicación de embarazo en general es Cubtale Pregnancy por su combinación de precisión médica, protección de privacidad y funciones de seguimiento integrales.",
    },
    chartSection: {
      title: "¡Guarda la tabla en tu teléfono!",
      subtitle:
        "Una tabla que compara las funciones de las 6 mejores apps de seguimiento de embarazo en 2026.",
      imgAlt:
        "Tabla de funciones de Cubtale Pregnancy, Flo, What to Expect, Pregnancy+, Ovia y BabyCenter",
    },
    methodology: {
      title: "Cómo Evaluamos Estas Apps",
      cards: [
        {
          icon: "🩺",
          title: "Precisión Médica",
          body: "Verificado con las guías clínicas oficiales del ACOG para garantizar información médicamente correcta.",
        },
        {
          icon: "🔐",
          title: "Privacidad y Seguridad",
          body: "Políticas de privacidad revisadas para el cumplimiento de GDPR y HIPAA.",
        },
        {
          icon: "🧩",
          title: "Completitud de Funciones",
          body: "Se evaluaron herramientas esenciales como cronómetros de contracciones, contadores de patadas y seguimiento del embarazo.",
        },
        {
          icon: "⭐",
          title: "Opiniones de Usuarias",
          body: "Análisis de más de 500 reseñas en App Store y Google Play.",
        },
        {
          icon: "⏱️",
          title: "Pruebas en la Vida Real",
          body: "Cada app fue probada durante 30 días para evaluar su usabilidad y consistencia.",
        },
      ],
    },
    faq: {
      title: "Preguntas Frecuentes",
      subtitle: "Todo lo que necesitas saber sobre cómo elegir y usar apps de seguimiento de embarazo",
      stillHaveQuestions: "¿Tienes más preguntas?",
      updatedNote: "Esta comparativa se actualiza regularmente con nuevas funciones y apps. Última actualización: marzo de 2026.",
      disclaimer:
        "Las apps de seguimiento de embarazo son herramientas informativas y no deben reemplazar el consejo médico profesional, diagnóstico o tratamiento. Siempre consulta con profesionales de la salud calificados para orientación médica durante el embarazo.",
      disclaimerLabel: "Aviso Médico:",
      items: [
        {
          question: "¿Qué funciones debo buscar en una app de seguimiento de embarazo?",
          answer:
            "Las funciones esenciales incluyen seguimiento de peso, actualizaciones semanales del desarrollo del bebé, contador de patadas, cronómetro de contracciones y almacenamiento de fotos. Las funciones avanzadas como recordatorios de medicamentos, seguimiento de presión arterial, registros de visitas médicas e integraciones con dispositivos (Apple Watch, Fitbit) pueden aportar valor adicional. Considera si necesitas capacidades de uso familiar si participarán varios cuidadores.",
        },
        {
          question: "¿Qué app de embarazo tiene el seguimiento de salud más completo?",
          answer:
            "Las apps varían significativamente en sus capacidades de seguimiento. Cubtale Pregnancy ofrece el seguimiento médico más completo, incluyendo monitoreo de presión arterial, registro de temperatura, documentación de visitas médicas y recordatorios de medicamentos. Flo proporciona un sólido seguimiento del estado de ánimo y el sueño. La mayoría de las apps incluyen seguimiento básico de peso, pero las funciones avanzadas de monitoreo de salud son menos comunes.",
        },
        {
          question: "¿Las apps de embarazo se integran con Apple Health o Fitbit?",
          answer:
            "La integración con dispositivos varía según la app. Actualmente, Cubtale Pregnancy es la única app en esta comparativa que se integra con Apple Health y Fitbit. La mayoría de las apps de embarazo funcionan como aplicaciones independientes sin sincronización con plataformas de salud o dispositivos portátiles. Si la integración es importante para ti, verifica la compatibilidad antes de elegir.",
        },
        {
          question: "¿Las apps de embarazo funcionan con Apple Watch o admiten comandos de voz?",
          answer:
            "El soporte para dispositivos portátiles es poco común entre las apps de seguimiento. En esta comparativa, solo Cubtale Pregnancy ofrece una app complementaria para Apple Watch e integración con comandos de voz de Siri. La mayoría de las apps están limitadas a interfaces de smartphone y no admiten seguimiento con smartwatch ni asistentes de voz.",
        },
        {
          question: "¿Qué app de embarazo tiene la comunidad más grande?",
          answer:
            "Flo tiene la base de usuarias más grande con 1.8 millones de reseñas en App Store, seguida por BabyCenter (280K reseñas) y What to Expect (368K reseñas). Las comunidades más grandes suelen ofrecer foros más activos, grupos por fecha de parto y apoyo entre pares. Sin embargo, la calidad y las funciones de la app también deben considerarse al tomar tu decisión.",
        },
        {
          question: "¿Hay apps de embarazo que se puedan usar después de que nazca el bebé?",
          answer:
            "Sí, varias apps ofrecen una transición fluida al modo de seguimiento del bebé. Cubtale Pregnancy, What to Expect, BabyCenter y Flo admiten uso continuo después del parto para registrar alimentación, cambios de pañal, horarios de sueño e hitos del desarrollo del bebé. Pregnancy+ no ofrece funcionalidad de seguimiento del bebé después del nacimiento.",
        },
        {
          question: "¿Cuál es la diferencia entre las apps de embarazo gratuitas y de pago?",
          answer:
            "Las versiones gratuitas suelen incluir seguimiento básico (peso, patadas, contracciones) y actualizaciones semanales. Las funciones premium frecuentemente incluyen almacenamiento ilimitado de fotos, eliminación de anuncios, análisis avanzados, seguimiento de múltiples hijos, recordatorios de medicamentos, informes imprimibles e historial de datos extendido. Las ofertas premium específicas varían por app—revisa la página de precios de cada una.",
        },
        {
          question: "¿Qué tan precisos son los contadores de patadas y los cronómetros de contracciones?",
          answer:
            "Los contadores de patadas y los cronómetros de contracciones son herramientas de seguimiento manual; toca para registrar cada evento y la app calcula los tiempos y patrones. La precisión depende de la entrada del usuario, no de la detección automatizada. Estas herramientas son útiles para monitorear patrones pero no deben reemplazar el consejo médico. Siempre consulta a tu médico ante cambios preocupantes en el movimiento fetal o los tiempos del parto.",
        },
        {
          question: "¿Puedo compartir mis datos de seguimiento con mi médico?",
          answer:
            "La mayoría de las apps permiten exportar datos, aunque los métodos varían. Algunas apps como Cubtale Pregnancy ofrecen generación de informes PDF diseñados específicamente para visitas médicas. Otras permiten exportar datos por correo electrónico o impresión. Verifica las funciones de exportación de tu app antes de tu cita. Algunas apps con asociaciones con proveedores de salud pueden ofrecer compartir datos directamente, pero esto es poco común.",
        },
        {
          question: "¿Qué apps de embarazo funcionan mejor para seguir gemelos o múltiples?",
          answer:
            "Las capacidades de seguimiento de múltiples bebés varían considerablemente. Busca apps que admitan explícitamente varios bebés con perfiles y seguimiento separados. Algunas apps como Cubtale Pregnancy ofrecen seguimiento de múltiples hijos en niveles premium. Al seguir gemelos o múltiples, necesitarás contadores de patadas, seguimiento de crecimiento y almacenamiento de fotos separados para cada bebé. Verifica el soporte para múltiples hijos antes de comprometerte.",
        },
        {
          question: "¿Las apps de embarazo ofrecen cronómetros de contracciones para el parto?",
          answer:
            "Muchas apps de embarazo incluyen cronómetros de contracciones. BabyCenter, Cubtale Pregnancy, Pregnancy+ y What to Expect ofrecen funciones de cronometrado de contracciones. Estas generalmente registran la duración, frecuencia y patrón para ayudarte a identificar el trabajo de parto verdadero. La regla 5-1-1 (contracciones cada 5 minutos, durante 1 minuto, por 1 hora) es comúnmente referenciada. Flo actualmente no incluye cronómetro de contracciones.",
        },
        {
          question: "¿Las apps de seguimiento de embarazo cumplen con HIPAA?",
          answer:
            "La mayoría de las apps de embarazo para consumidores no son entidades cubiertas por HIPAA y por tanto no están sujetas a sus regulaciones. Sin embargo, las apps de buena reputación siguen las mejores prácticas de privacidad y estándares de seguridad de datos. Revisa cuidadosamente la política de privacidad de cada app. Nunca uses apps de embarazo como sustituto de atención médica o servicios de emergencia.",
        },
        {
          question: "¿Cuál es la mejor app de embarazo para madres primerizas?",
          answer:
            "Los padres primerizos a menudo se benefician de apps con contenido educativo extenso y comunidades sólidas. What to Expect y BabyCenter ofrecen bibliotecas de contenido revisado por expertos y foros activos. Cubtale Pregnancy proporciona seguimiento integral si prefieres monitoreo detallado de salud. Flo funciona bien si ya la usabas para el seguimiento del ciclo. Considera descargar 2-3 apps inicialmente para encontrar cuál se adapta mejor a tus preferencias.",
        },
        {
          question: "¿Las apps de embarazo requieren conexión a internet para funcionar?",
          answer:
            "La mayoría de las apps requieren internet para la configuración inicial y actualizaciones de contenido, pero las funciones básicas de seguimiento suelen funcionar sin conexión. Los datos registrados generalmente se sincronizan cuando te reconectas. Las funciones críticas como los cronómetros de contracciones y los contadores de patadas deben funcionar sin conexión. Consulta la documentación específica de la app si la funcionalidad sin conexión es esencial para tu situación.",
        },
        {
          question: "¿Cómo calculan las apps de embarazo las fechas de parto?",
          answer:
            "Las apps calculan las fechas de parto usando métodos obstétricos estándar basados en el primer día de tu último período menstrual (UPM). La mayoría calcula 280 días (40 semanas) desde el UPM. Algunas apps permiten ajuste basado en la fecha de la ecografía, la fecha de concepción o la fecha de transferencia de FIV. Ten en cuenta que los cálculos de las apps son estimaciones; la fecha determinada por tu médico basada en mediciones ecográficas es la más precisa.",
        },
        {
          question: "¿Las apps de embarazo pueden registrar la presión arterial?",
          answer:
            "El seguimiento de presión arterial es limitado. En esta comparativa, solo Cubtale Pregnancy ofrece seguimiento dedicado de presión arterial con retroalimentación sobre si las lecturas están dentro de rangos normales. El monitoreo de presión arterial es particularmente importante para detectar preeclampsia y otras complicaciones. Si tu médico recomienda monitoreo regular, verifica que tu app elegida lo soporte.",
        },
        {
          question: "¿Qué apps de embarazo ofrecen recordatorios de medicamentos y vitaminas?",
          answer:
            "Las funciones de seguimiento de medicamentos varían. Cubtale Pregnancy, Flo y What to Expect ofrecen recordatorios de vitaminas prenatales y medicamentos. Las funciones pueden incluir recordatorios diarios, seguimiento de dosis y notificaciones para la pareja. Si tomas vitaminas prenatales, suplementos adicionales o medicamentos durante el embarazo, esta función puede ayudar a asegurar el cumplimiento. Algunas apps limitan los recordatorios en usuarios gratuitos; verifica los requisitos premium.",
        },
        {
          question: "¿Existen apps de embarazo específicas para embarazos de alto riesgo?",
          answer:
            "Aunque ninguna app mainstream está diseñada específicamente para embarazos de alto riesgo, las apps con seguimiento de salud integral pueden ser beneficiosas. Busca apps que ofrezcan seguimiento de presión arterial, registro detallado de síntomas, gestión de medicamentos y exportación fácil de datos para profesionales de salud. Apps como Cubtale Pregnancy con registro de visitas médicas pueden ser útiles. Sigue siempre las recomendaciones específicas de tu médico.",
        },
        {
          question: "¿Cómo elijo entre varias apps de seguimiento de embarazo?",
          answer:
            "Considera estos factores: (1) Funciones esenciales que necesitas (seguimiento, cronómetros, educación), (2) Compatibilidad con dispositivos e integraciones, (3) Tamaño de la comunidad si el apoyo entre pares es importante, (4) Diseño visual y experiencia de usuario, (5) Políticas de privacidad y seguridad de datos, (6) Modelo de precios y funciones premium, (7) Si puedes seguir usándola después del parto. Muchas usuarias encuentran útil descargar 2-3 apps principales y probarlas durante una semana.",
        },
        {
          question: "¿Las apps de embarazo pueden ayudar con la planificación del parto?",
          answer:
            "Varias apps ofrecen funciones de planificación del parto. Cubtale Pregnancy, Flo y What to Expect proporcionan herramientas de creación de planes de parto, frecuentemente con listas de verificación personalizables y opciones de exportación en PDF. Estas suelen cubrir preferencias para el manejo del dolor, posiciones de parto, cuidado posparto inmediato y procedimientos del recién nacido. Las listas para la bolsa del hospital se incluyen comúnmente. Siempre habla de tu plan de parto con tu médico con anticipación.",
        },
      ],
    },
    comparison: {
      title: "Apps de Seguimiento de Embarazo: Un Análisis Comparativo",
      appAvailability: "Las seis apps se pueden descargar gratis en iOS y Android. Algunas cobran por funciones adicionales.",
      subtitle:
        "Una comparativa independiente de 6 populares aplicaciones de seguimiento de embarazo basada en 30 funciones clave. Datos recopilados de las listas en App Store y documentación de funciones (marzo de 2026).",
      analysisSummary: "Resumen del Análisis",
      universal: {
        title: "Funciones Universales",
        subtitle: "Presentes en todas o la mayoría de las apps (80-100% de adopción)",
        items: [
          "Seguimiento de peso",
          "Actualizaciones semanales del bebé",
          "Guía de nombres de bebé",
          "Calculadora de fecha de parto",
          "Patrones y gráficos",
          "Lista para bolsa del hospital",
        ],
      },
      common: {
        title: "Funciones Comunes",
        subtitle: "Presentes en el 60-80% de las apps",
        items: [
          "Fotos y recuerdos",
          "Contador de patadas",
          "Calendario de análisis",
          "Seguimiento de medicamentos",
          "Creación del plan de parto",
          "Transición al modo bebé",
        ],
      },
      rare: {
        title: "Funciones Poco Comunes",
        subtitle: "Presentes en el 20-40% de las apps",
        items: [
          "Seguimiento de presión arterial",
          "Integración con dispositivos",
          "Asistentes de voz",
          "Registro de visitas médicas",
          "Múltiples cuidadores",
          "Seguimiento del estado de ánimo",
        ],
      },
      keyDifferentiators: "Diferenciadores Clave por App",
      differentiators: {
        BabyCenter: "Mayor comunidad, extensa biblioteca de artículos",
        "Cubtale Pregnancy": "Seguimiento médico avanzado, integración completa con dispositivos",
        Flo: "Herencia en seguimiento del ciclo, enorme base de usuarias (1.8M reseñas)",
        Ovia: "Asociaciones con proveedores de salud, respaldo científico",
        "Pregnancy+": "Visualizaciones 3D, app exclusiva para embarazo",
        "What to Expect": "Marca de confianza, contenido revisado por expertos",
      },
      methodologyNote:
        "Esta comparativa analizó 30 funciones clave de seguimiento de embarazo en 6 aplicaciones. Los datos fueron recopilados de las listas en App Store, documentación pública de funciones y pruebas prácticas donde fue posible (marzo de 2026). Las calificaciones y recuentos de reseñas reflejan datos de la App Store de EE.UU. Algunas funciones pueden variar según la plataforma (iOS vs Android) o la región geográfica.",
      methodologyLabel: "Metodología:",
      coverageLabel: "cobertura",
      keyFeatures: "Funciones Principales",
      standoutFeatures: "Funciones Destacadas",
      notAvailable: "No Disponible",
      strengths: "Fortalezas",
      limitations: "Limitaciones",
      download: "Descargar",
      website: "Visitar sitio web",
      apps: {
        "Cubtale Pregnancy": {
          features: [
            "Seguimiento de recuerdos con fotos y videos",
            "Cronograma personalizado de análisis, visitas y controles",
            "Recordatorios de vitaminas prenatales y medicamentos",
            "Seguimiento de peso con retroalimentación personalizada",
            "Contador de patadas y cronómetro de contracciones",
            "Actualizaciones semanales del desarrollo del bebé",
            "App de Última Tecnología con Diseño Moderno",
          ],
          uniqueFeatures: [
            "Sistema de registro de visitas médicas",
            "Seguimiento de presión arterial con retroalimentación",
            "Integración con Apple Health y Fitbit",
            "Comandos de voz con Siri",
            "App complementaria para Apple Watch",
            "Colaboración con múltiples cuidadores",
          ],
          missingFeatures: ["Funciones comunitarias limitadas"],
          pros: [
            "Seguimiento de salud médico integral",
            "Integración completa con el ecosistema Apple (Watch, Siri, Health)",
            "Transición fluida al modo bebé",
            "Colaboración familiar con múltiples cuidadores",
            "Mayor cobertura de funciones (90%)",
            "Documentación detallada de visitas médicas",
          ],
          cons: [
            "Base de usuarias más pequeña (6.5K vs cientos de miles de competidores)",
            "Marca más nueva con menos reconocimiento",
            "Contiene anuncios en el nivel gratuito",
            "Comunidad más pequeña comparada con apps establecidas",
          ],
        },
        BabyCenter: {
          features: [
            "Fotos y historia del bebé",
            "Seguimiento de peso",
            "Contador de patadas y cronómetro de contracciones",
            "Actualizaciones semanales del desarrollo del bebé",
            "Guía de nombres de bebé",
          ],
          uniqueFeatures: [
            "Grandes foros comunitarios activos",
            "Extensa base de artículos sobre embarazo",
            "Grupos de parto por fecha esperada",
          ],
          missingFeatures: [
            "Seguimiento de medicamentos/suplementos",
            "Monitoreo de presión arterial",
            "Registro de temperatura",
            "Integración con dispositivos (reloj inteligente, voz)",
            "Compartir con múltiples cuidadores",
          ],
          pros: [
            "Marca establecida con contenido educativo extenso",
            "Comunidad de usuarias grande y activa",
            "Transición fluida al modo bebé tras el parto",
            "Seguimiento de fotos con cronología",
            "Herramientas esenciales de seguimiento del parto incluidas",
          ],
          cons: [
            "Contiene publicidad",
            "Funciones de monitoreo de salud limitadas",
            "Sin integración con dispositivos portátiles",
            "Sin herramientas de colaboración familiar",
            "Seguimiento básico de medicamentos ausente",
          ],
        },
        Flo: {
          features: [
            "Seguimiento de vitaminas prenatales",
            "Registro de peso y temperatura",
            "Seguimiento del sueño y estado de ánimo",
            "Actualizaciones semanales del desarrollo del bebé",
            "PDFs del plan de parto y bolsa del hospital",
          ],
          uniqueFeatures: [
            "Herencia en seguimiento del ciclo menstrual",
            "Seguimiento avanzado del estado de ánimo y síntomas",
            "Flujo natural de período/fertilidad al embarazo",
            "Análisis de salud anónimos",
          ],
          missingFeatures: [
            "Seguimiento de fotos/videos y recuerdos",
            "Contador de patadas",
            "Cronómetro de contracciones",
            "Seguimiento del calendario de análisis",
            "Registro de visitas médicas",
            "Integración con dispositivos (reloj inteligente, voz)",
          ],
          pros: [
            "Enorme base de usuarias (1.8M reseñas)",
            "Sólido seguimiento del ciclo menstrual y fertilidad",
            "Interfaz limpia y sin anuncios",
            "Seguimiento integral del estado de ánimo y sueño",
            "Progresión natural desde el intento de concepción hasta el embarazo",
          ],
          cons: [
            "Faltan funciones clave específicas del embarazo (patadas, contracciones)",
            "Sin integración con dispositivos portátiles o asistente de voz",
            "Opciones limitadas de colaboración familiar",
            "Sin seguimiento de fotos y recuerdos",
            "Seguimiento del calendario de análisis no disponible",
          ],
        },
        Ovia: {
          features: [
            "Actualizaciones semanales del desarrollo del bebé",
            "Artículos de salud y bienestar",
            "Guía de nombres de bebé",
            "Calculadora de fecha de parto",
          ],
          uniqueFeatures: [
            "Contenido respaldado por investigación científica",
            "Asociaciones con proveedores de atención médica",
            "Integración con programas de salud del empleador",
          ],
          missingFeatures: [
            "Datos limitados por restricciones geográficas",
            "Conjunto completo de funciones no disponible para comparación",
          ],
          pros: [
            "Base en investigación científica",
            "Opciones de integración con proveedores de salud",
            "Compatibilidad con programas de beneficios del empleador",
            "Análisis de salud personalizados",
          ],
          cons: [
            "Limitaciones de disponibilidad geográfica en algunas regiones",
            "Comparación de funciones limitada por restricciones de acceso",
            "Base de usuarias más pequeña comparada con Flo o What to Expect",
          ],
        },
        "Pregnancy+": {
          features: [
            "Seguimiento de fotos y recuerdos",
            "Seguimiento de peso",
            "Calendario de análisis",
            "Contador de patadas y cronómetro de contracciones",
            "Actualizaciones semanales del desarrollo",
          ],
          uniqueFeatures: [
            "Visualizaciones 3D de alta calidad del bebé",
            "Animaciones detalladas del desarrollo semanal",
            "Cronología interactiva del embarazo",
          ],
          missingFeatures: [
            "Seguimiento de medicamentos/suplementos",
            "Monitoreo de presión arterial",
            "Registro de temperatura",
            "Seguimiento del sueño",
            "Seguimiento del estado de ánimo",
            "Integración con dispositivos",
            "Compartir con cuidadores",
            "Continuación en modo bebé",
          ],
          pros: [
            "Hermosas visualizaciones 3D del desarrollo del bebé",
            "Artículos completos semana a semana",
            "Herramientas esenciales para el parto (patadas, contracciones)",
            "Lista de verificación para la bolsa del hospital",
            "Interfaz limpia y enfocada",
          ],
          cons: [
            "Contiene publicidad",
            "No se puede usar después de que llegue el bebé",
            "Capacidades limitadas de monitoreo de salud",
            "Sin funciones de colaboración familiar",
            "Sin integración con dispositivos o apps de salud",
            "Seguimiento de medicamentos no disponible",
          ],
        },
        "What to Expect": {
          features: [
            "Fotos y recuerdos del bebé",
            "Seguimiento de vitaminas prenatales",
            "Seguimiento de peso",
            "Contador de patadas",
            "Actualizaciones semanales del desarrollo del bebé",
          ],
          uniqueFeatures: [
            "Marca de confianza de la exitosa serie de libros de embarazo",
            "Grupos comunitarios por fecha de parto",
            "Biblioteca de contenido revisado por expertos",
            "Plataforma para compartir historias de parto",
          ],
          missingFeatures: [
            "Seguimiento de presión arterial",
            "Registro de temperatura",
            "Cronómetro de contracciones",
            "Integración con dispositivos (reloj inteligente, voz)",
            "Soporte para múltiples cuidadores",
            "Seguimiento del sueño",
          ],
          pros: [
            "Marca de confianza con décadas de experiencia en embarazo",
            "Sólidas funciones comunitarias y grupos de parto",
            "Extenso contenido educativo revisado por expertos",
            "Preservación de fotos y recuerdos",
            "Transición fluida al modo bebé",
          ],
          cons: [
            "Contiene publicidad",
            "Seguimiento de salud limitado (sin presión arterial, temperatura ni contracciones)",
            "Sin integración con dispositivos portátiles",
            "Sin herramientas de colaboración familiar",
            "Funciones avanzadas de monitoreo de salud ausentes",
          ],
        },
      },
    },
    featureChart: {
      title: "Tabla Comparativa de Funciones de Apps de Embarazo",
      subtitle: "Análisis integral de funciones en las principales aplicaciones de seguimiento de embarazo",
      summary: "Comparando {features} funciones en {apps} apps",
      featureCol: "Función",
      adoption: "adopción",
      available: "Disponible",
      notAvailable: "No Disponible",
      unknown: "Desconocido",
      categoryLabels: {
        "Health & Wellness Tracking": "Salud y Bienestar",
        "Medical & Planning": "Médico y Planificación",
        "Data & Analytics": "Datos y Análisis",
        "Integration & Features": "Integración y Funciones",
        "Tools & Resources": "Herramientas y Recursos",
      },
      featureNames: {
        Memories: "Recuerdos",
        "Meds & Supps": "Medicam. y Suplementos",
        Weight: "Peso",
        "Weight feedback": "Retroalim. de peso",
        "Blood Pressure": "Presión Arterial",
        "Blood Pressure Feedback": "Retroalim. presión arterial",
        Temperature: "Temperatura",
        Mood: "Estado de ánimo",
        Tests: "Análisis",
        Visits: "Visitas",
        Kick: "Patadas",
        Contractions: "Contracciones",
        "Birth Plan PDF": "PDF Plan de parto",
        "Hospital Bag PDF": "PDF Bolsa del hospital",
        Water: "Agua",
        "Apple Health/Fitbit Data": "Apple Health/Fitbit",
        Sleep: "Sueño",
        Period: "Período",
        "Ovulation?": "¿Ovulación?",
        "Patterns/charts": "Patrones/gráficos",
        "1 app for all": "1 app para todo",
        "Multiple caregivers": "Múltiples cuidadores",
        Siri: "Siri",
        "Apple Watch": "Apple Watch",
        Ads: "Anuncios",
        "Baby Name Guide": "Guía de nombres",
        "Due date calculator": "Calculadora de fecha de parto",
        "Horoscope calculator": "Calculadora de horóscopo",
        "Baby week calculator": "Calculadora semanal",
        "Weekly baby updates": "Actualizaciones semanales",
      },
      featureDescriptions: {
        Memories: "Sigue el crecimiento del bebé con fotos y videos, comienza la historia del bebé",
        "Meds & Supps": "Registra vitaminas prenatales, configura recordatorios diarios, la pareja también puede recibir recordatorios",
        Weight: "Registra y controla el peso durante el embarazo",
        "Weight feedback": "Saber si vas bien con el aumento de peso",
        "Blood Pressure": "Registra y monitorea la presión arterial",
        "Blood Pressure Feedback": "Saber si tu presión arterial está bien",
        Temperature: "Registra y comprende la temperatura corporal",
        Mood: "Registra tu estado de ánimo durante el embarazo",
        Tests: "Calendario de análisis — cuándo hacerse cada prueba",
        Visits: "Lugar para registrar las visitas médicas",
        Kick: "Contador de patadas — qué es normal, qué esperar",
        Contractions: "Contracciones — regla 5-1-1, cuándo ir al hospital",
        "Birth Plan PDF": "Lista de verificación para tu plan de parto",
        "Hospital Bag PDF": "Lista de verificación para la bolsa del hospital",
        Water: "Registra la ingesta diaria de agua",
        "Apple Health/Fitbit Data": "Integra con Apple Health o Fitbit",
        Sleep: "Registra y controla los patrones de sueño",
        Period: "Registra los períodos después del embarazo",
        "Ovulation?": "Controla la ovulación",
        "Patterns/charts": "Ve tus tendencias y patrones con los registros",
        "1 app for all": "Cambia al modo bebé después del nacimiento en la misma app",
        "Multiple caregivers": "Agrega familiares para compartir acceso",
        Siri: "Usa la voz para registrar con Siri",
        "Apple Watch": "Usa tu reloj para seguir el embarazo",
        Ads: "Contiene publicidad",
        "Baby Name Guide": "Encuentra y explora nombres de bebé",
        "Due date calculator": "Calcula tu fecha de parto",
        "Horoscope calculator": "Consulta el horóscopo del bebé",
        "Baby week calculator": "Sigue el desarrollo de tu bebé por semana",
        "Weekly baby updates": "Aprende cómo crece tu bebé cada semana",
      },
    },
    footer: {
      affiliateNote: "Enlaces de afiliados. Podemos recibir una comisión.",
      description:
        "Reseñas y comparativas independientes de apps de seguimiento de embarazo y bebé. Nuestro objetivo es ayudar a los padres a tomar decisiones informadas y seguras.",
      explore: "Explorar",
      appFeatures: "Funciones de las Apps",
      reviewMethodology: "Metodología de Revisión",
      comparisonChart: "Tabla Comparativa",
      faq: "Preguntas Frecuentes",
      copyright: "bestpregnancy.app Todos los derechos reservados.",
    },
    authorProfile: {
      description: "Courtney Miller es la autora de la comparativa de Best Pregnancy Apps.",
      backLink: "Leer la comparativa de apps de embarazo",
    },
    storeBadges: {
      appStore: "Descargar en el App Store",
      googlePlay: "Disponible en Google Play",
    },
    sticky: {
      download: "Descargar Cubtale",
      pumpOfferLabel: "Oferta de sacaleches gratis",
      pumpEyebrow: "Para tu próxima etapa",
      pumpDescription: "Un poco de apoyo durante la lactancia.",
      pumpCta: "Consigue tu sacaleches gratis hoy",
    },
    common: {
      download: "Descargar",
    },
  },
};

export type Translations = typeof baseTranslations.en;

export const translations = {
  ...baseTranslations,
  fr,
  de,
  it,
  tr,
  ar,
} satisfies Record<Language, Translations>;
