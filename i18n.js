/* ═══════════════════════════════════════════
   BDA - Internationalization (i18n)
   Arabic / English Translation System
   ═══════════════════════════════════════════ */

const translations = {
    en: {
        // Nav
        nav_about: "About",
        nav_genomics: "Genomics",
        nav_transcriptomics: "Transcriptomics",
        nav_proteomics: "Proteomics",
        nav_team: "Our Team",
        nav_contact: "Contact",

        // Hero
        hero_badge: "Advanced Bioinformatics Platform",
        hero_title: "Transforming Biological Data Into Meaningful Insights",
        hero_subtitle: "Comprehensive bioinformatics and computational biology services for genomics, transcriptomics, proteomics, and beyond.",
        hero_cta: "Get Started",
        hero_learn: "Learn More",
        stat_projects: "Projects Completed",
        stat_clients: "Research Partners",
        stat_years: "Years Experience",

        // About
        about_tag: "Who We Are",
        about_title: "About BDA",
        about_p1: "Biological Data Analysis (BDA) provides comprehensive bioinformatics and computational biology services to support research in genomics, transcriptomics, proteomics, and related fields.",
        about_p2: "Our goal is to transform complex biological data into meaningful insights using advanced analytical tools, robust pipelines, and expert interpretation.",
        about_p3: "We assist researchers, laboratories, and institutions in accelerating discoveries and improving scientific outcomes.",
        feat1_title: "Expert Analysis",
        feat1_desc: "Advanced computational pipelines powered by domain expertise.",
        feat2_title: "Data-Driven",
        feat2_desc: "Robust statistical methods for reliable, reproducible results.",
        feat3_title: "Full Pipeline",
        feat3_desc: "End-to-end solutions from raw data to publication-ready insights.",
        feat4_title: "Collaborative",
        feat4_desc: "Partnering with researchers to drive impactful discoveries.",

        // Genomics
        genomics_tag: "DNA-Level Analysis",
        genomics_title: "Genomic Services",
        genomics_desc: "Comprehensive DNA-level analysis and genomic data interpretation services.",
        wgs_title: "Whole Genome Sequencing",
        wgs_desc: "Comprehensive analysis of complete genomic DNA to identify genetic variations, mutations, and structural changes.",
        meta_title: "Metagenomics",
        meta_desc: "Study of genetic material recovered directly from environmental samples to analyze microbial communities without culturing.",
        micro_title: "Microbiome Analysis",
        micro_desc: "Profiling of microbial populations in various environments to understand composition, diversity, and functional roles.",

        // Transcriptomics
        trans_tag: "RNA-Level Analysis",
        trans_title: "Transcriptomic Services",
        trans_desc: "RNA-level analysis to study gene expression and regulation.",
        rnaseq_title: "RNA Sequencing (RNA-Seq)",
        rnaseq_desc: "Quantitative and qualitative analysis of RNA transcripts to evaluate gene expression patterns.",
        mirna_title: "MicroRNA Analysis",
        mirna_desc: "Identification and functional analysis of small non-coding RNAs involved in gene regulation.",
        ncrna_title: "Coding & Non-coding RNA",
        ncrna_desc: "Comprehensive profiling of mRNA and non-coding RNA species to understand transcriptional complexity.",

        // Proteomics
        prot_tag: "Protein & Metabolic Analysis",
        prot_title: "Proteomic Services",
        prot_desc: "Protein-level and metabolic analyses for comprehensive biological understanding.",
        protseq_title: "Protein Sequencing",
        protseq_desc: "Identification and characterization of proteins to understand structure, function, and interactions.",
        tmetab_title: "Targeted Metabolomics",
        tmetab_desc: "Quantitative analysis of specific metabolites of interest for focused research objectives.",
        umetab_title: "Untargeted Metabolomics",
        umetab_desc: "Global profiling of metabolites to discover novel biomarkers and metabolic pathways.",

        // Team
        team_tag: "The Experts",
        team_title: "Our Team",
        team_desc: "Meet the researchers and experts driving BDA forward.",
        team1_role: "Bioinformatics Specialist",
        team1_bio: "Over 10 years of experience in genomic data analysis, specializing in NGS pipelines and variant analysis.",
        team2_role: "Molecular Biologist",
        team2_bio: "Focuses on transcriptomics and RNA biology, with extensive experience in RNA-Seq and gene expression studies.",
        team3_role: "Proteomics Expert",
        team3_bio: "Specializes in protein identification and metabolomics, contributing to biomarker discovery and systems biology.",
        team4_role: "Data Scientist",
        team4_bio: "Applies machine learning and statistical modeling to large-scale biological datasets for predictive analysis.",

        // Contact
        contact_tag: "Get In Touch",
        contact_title: "Contact Us",
        contact_desc: "Ready to transform your biological data? Let's discuss your project.",
        form_name: "Full Name",
        form_email: "Email Address",
        form_subject: "Subject",
        form_message: "Your Message",
        form_send: "Send Message",
        info_email_title: "Email",
        info_location_title: "Location",
        info_location: "Available Worldwide — Remote Services",
        info_social_title: "Connect",

        // Footer
        footer_text: "© 2025 Biological Data Analysis. All rights reserved.",

        // Toast
        toast_success: "Message sent successfully!",
    },

    ar: {
        // Nav
        nav_about: "من نحن",
        nav_genomics: "الجينوميات",
        nav_transcriptomics: "النسخ الجيني",
        nav_proteomics: "البروتيوميات",
        nav_team: "فريقنا",
        nav_contact: "تواصل معنا",

        // Hero
        hero_badge: "منصة متقدمة للمعلوماتية الحيوية",
        hero_title: "تحويل البيانات البيولوجية إلى رؤى ذات معنى",
        hero_subtitle: "خدمات شاملة في المعلوماتية الحيوية والبيولوجيا الحاسوبية للجينوميات والنسخ الجيني والبروتيوميات وغيرها.",
        hero_cta: "ابدأ الآن",
        hero_learn: "اعرف المزيد",
        stat_projects: "مشروع مكتمل",
        stat_clients: "شريك بحثي",
        stat_years: "سنوات خبرة",

        // About
        about_tag: "من نحن",
        about_title: "عن BDA",
        about_p1: "يقدم تحليل البيانات البيولوجية (BDA) خدمات شاملة في المعلوماتية الحيوية والبيولوجيا الحاسوبية لدعم البحوث في الجينوميات والنسخ الجيني والبروتيوميات والمجالات ذات الصلة.",
        about_p2: "هدفنا تحويل البيانات البيولوجية المعقدة إلى رؤى ذات معنى باستخدام أدوات تحليلية متقدمة وخطوط أنابيب قوية وتفسير خبير.",
        about_p3: "نساعد الباحثين والمختبرات والمؤسسات في تسريع الاكتشافات وتحسين النتائج العلمية.",
        feat1_title: "تحليل خبير",
        feat1_desc: "خطوط أنابيب حاسوبية متقدمة مدعومة بخبرة متخصصة.",
        feat2_title: "قائم على البيانات",
        feat2_desc: "طرق إحصائية قوية لنتائج موثوقة وقابلة للتكرار.",
        feat3_title: "خط أنابيب كامل",
        feat3_desc: "حلول شاملة من البيانات الخام إلى رؤى جاهزة للنشر.",
        feat4_title: "تعاوني",
        feat4_desc: "شراكة مع الباحثين لتحقيق اكتشافات مؤثرة.",

        // Genomics
        genomics_tag: "تحليل على مستوى الحمض النووي",
        genomics_title: "خدمات الجينوميات",
        genomics_desc: "خدمات شاملة لتحليل وتفسير البيانات الجينومية على مستوى الحمض النووي.",
        wgs_title: "تسلسل الجينوم الكامل",
        wgs_desc: "تحليل شامل للحمض النووي الجينومي الكامل لتحديد التغيرات الجينية والطفرات والتغيرات الهيكلية.",
        meta_title: "الميتاجينوميات",
        meta_desc: "دراسة المادة الوراثية المستخلصة مباشرة من العينات البيئية لتحليل المجتمعات الميكروبية.",
        micro_title: "تحليل الميكروبيوم",
        micro_desc: "تصنيف المجتمعات الميكروبية في البيئات المختلفة لفهم التركيب والتنوع والأدوار الوظيفية.",

        // Transcriptomics
        trans_tag: "تحليل على مستوى الـ RNA",
        trans_title: "خدمات النسخ الجيني",
        trans_desc: "تحليل على مستوى الـ RNA لدراسة التعبير الجيني والتنظيم.",
        rnaseq_title: "تسلسل الـ RNA (RNA-Seq)",
        rnaseq_desc: "تحليل كمي ونوعي لنسخ الـ RNA لتقييم أنماط التعبير الجيني.",
        mirna_title: "تحليل الـ MicroRNA",
        mirna_desc: "تحديد وتحليل وظيفي للـ RNA الصغير غير المشفر المشارك في تنظيم الجينات.",
        ncrna_title: "الـ RNA المشفر وغير المشفر",
        ncrna_desc: "تصنيف شامل لأنواع mRNA والـ RNA غير المشفر لفهم تعقيد النسخ.",

        // Proteomics
        prot_tag: "تحليل البروتينات والأيض",
        prot_title: "خدمات البروتيوميات",
        prot_desc: "تحليلات على مستوى البروتينات والأيض لفهم بيولوجي شامل.",
        protseq_title: "تسلسل البروتينات",
        protseq_desc: "تحديد وتوصيف البروتينات لفهم البنية والوظيفة والتفاعلات.",
        tmetab_title: "الأيض المستهدف",
        tmetab_desc: "تحليل كمي لمستقلبات محددة ذات أهمية لأهداف بحثية مركزة.",
        umetab_title: "الأيض غير المستهدف",
        umetab_desc: "تصنيف شامل للمستقلبات لاكتشاف مؤشرات حيوية جديدة ومسارات أيضية.",

        // Team
        team_tag: "الخبراء",
        team_title: "فريقنا",
        team_desc: "تعرف على الباحثين والخبراء الذين يقودون BDA.",
        team1_role: "أخصائي معلوماتية حيوية",
        team1_bio: "أكثر من 10 سنوات خبرة في تحليل البيانات الجينومية، متخصص في خطوط أنابيب NGS وتحليل المتغيرات.",
        team2_role: "عالمة أحياء جزيئية",
        team2_bio: "تركز على النسخ الجيني وبيولوجيا الـ RNA، مع خبرة واسعة في RNA-Seq ودراسات التعبير الجيني.",
        team3_role: "خبير بروتيوميات",
        team3_bio: "متخصص في تحديد البروتينات والأيض، يساهم في اكتشاف المؤشرات الحيوية وبيولوجيا الأنظمة.",
        team4_role: "عالم بيانات",
        team4_bio: "تطبيق التعلم الآلي والنمذجة الإحصائية على مجموعات البيانات البيولوجية واسعة النطاق للتحليل التنبؤي.",

        // Contact
        contact_tag: "تواصل معنا",
        contact_title: "اتصل بنا",
        contact_desc: "مستعد لتحويل بياناتك البيولوجية؟ دعنا نناقش مشروعك.",
        form_name: "الاسم الكامل",
        form_email: "البريد الإلكتروني",
        form_subject: "الموضوع",
        form_message: "رسالتك",
        form_send: "إرسال الرسالة",
        info_email_title: "البريد الإلكتروني",
        info_location_title: "الموقع",
        info_location: "متاح عالمياً — خدمات عن بُعد",
        info_social_title: "تواصل",

        // Footer
        footer_text: "© 2025 تحليل البيانات البيولوجية. جميع الحقوق محفوظة.",

        // Toast
        toast_success: "تم إرسال الرسالة بنجاح!",
    }
};

/**
 * i18n Engine - switches all [data-i18n] elements
 */
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('bda-lang') || 'en';
    }

    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('bda-lang', lang);

        const html = document.documentElement;
        html.lang = lang;
        html.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update all translatable elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Update lang button text
        const langBtn = document.querySelector('#langToggle .lang-text');
        if (langBtn) {
            langBtn.textContent = lang === 'en' ? 'عربي' : 'English';
        }
    }

    toggle() {
        const newLang = this.currentLang === 'en' ? 'ar' : 'en';
        this.setLanguage(newLang);
    }

    init() {
        this.setLanguage(this.currentLang);
    }
}

// Export globally
window.i18n = new I18n();
