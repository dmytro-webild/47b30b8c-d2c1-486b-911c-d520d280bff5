"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Flag, Lightbulb, MapPin, MessageSquare, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Anasayfa",
          id: "hero",
        },
        {
          name: "Simülasyonlar",
          id: "simulations",
        },
        {
          name: "Başvuru",
          id: "application",
        },
        {
          name: "Başarı Hikayeleri",
          id: "testimonials",
        },
        {
          name: "Blog",
          id: "blog",
        },
        {
          name: "SSS",
          id: "faq",
        },
        {
          name: "Eğitmenler",
          id: "team",
        },
        {
          name: "Ortaklar",
          id: "partners",
        },
      ]}
      brandName="Simülasyon Türkiye"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "glowing-orb",
      }}
      imagePosition="right"
      title="Geleceğin Karar Vericileri Burada Yetişiyor"
      description="Hukuk, İnsan Hakları ve Siyaset Simülasyonlarıyla Gerçek Dünyayı Deneyimle."
      buttons={[
        {
          text: "Hemen Başvur",
          href: "#application",
        },
        {
          text: "Simülasyonları Keşfet",
          href: "#simulations",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/corporate-team-workers-it-company_1303-19454.jpg"
      imageAlt="Modern adliye binası, meclis salonu ve insan haklarını temsil eden görseller"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-blond-student-smiling-happy-standing-university_839833-13551.jpg",
          alt: "Confident young male student",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businesswoman-making-phone-call-outdoors_23-2148002104.jpg",
          alt: "Smiling female student leader",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-tensed-business-man-office-lounge_1262-3739.jpg",
          alt: "Thoughtful male participant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-woman-showing-her-fists-white-background_176474-114273.jpg",
          alt: "Enthusiastic female student",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-people-having-fun_23-2149833016.jpg",
          alt: "Diverse group of young leaders",
        },
      ]}
      avatarText="25.000+ Genç Lider Katıldı"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Liderlik Gelişimi",
          icon: TrendingUp,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/diverse-pupils-public-library-attending-video-conference-webinar-lesson_482257-118026.jpg",
          alt: "Students collaborating learning",
        },
        {
          type: "text-icon",
          text: "Kritik Düşünme",
          icon: Lightbulb,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/group-diversity-friends-standing-staircase_53876-14005.jpg",
          alt: "Youth summit leadership building",
        },
        {
          type: "text-icon",
          text: "Etkili İletişim",
          icon: MessageSquare,
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "25.000+",
          title: "Katılımcı Sayısı",
          description: "Her yıl büyüyen genç lider topluluğu.",
          icon: Users,
        },
        {
          id: "m2",
          value: "150+",
          title: "Düzenlenen Simülasyon",
          description: "Çeşitli alanlarda gerçekçi deneyimler sunuyoruz.",
          icon: Flag,
        },
        {
          id: "m3",
          value: "81",
          title: "Şehir Sayısı",
          description: "Türkiye'nin dört bir yanından gençlere ulaşıyoruz.",
          icon: MapPin,
        },
        {
          id: "m4",
          value: "120+",
          title: "Eğitmen Sayısı",
          description: "Alanında uzman ve deneyimli eğitmen kadrosu.",
          icon: Award,
        },
      ]}
      title="Etki Alanımız ve Başarılarımız"
      description="Türkiye çapında gençlerin liderlik yolculuğuna ışık tutuyoruz."
    />
  </div>

  <div id="simulations" data-section="simulations">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          label: "Hukuk Simülasyonu",
          title: "Adaletin Kalbinde Yer Alın",
          items: [
            "Gerçekçi mahkeme salonu deneyimi",
            "Savcı, avukat ve hakim rolleriyle duruşma",
            "Dava analizi ve hukuki süreçleri anlama",
          ],
          buttons: [
            {
              text: "Detayları Gör",
              href: "#application",
            },
          ],
        },
        {
          id: "s2",
          label: "İnsan Hakları Simülasyonu",
          title: "Küresel Sorunlara Çözüm Üretin",
          items: [
            "Birleşmiş Milletler tarzı komisyon çalışmaları",
            "Küresel insan hakları sorunlarına odaklanma",
            "Raporlama ve uluslararası diyalog deneyimi",
          ],
          buttons: [
            {
              text: "Detayları Gör",
              href: "#application",
            },
          ],
        },
        {
          id: "s3",
          label: "Siyaset Simülasyonu",
          title: "Meclis Arenasında Liderlik Edin",
          items: [
            "Meclis ve komisyon yapılarında aktif rol",
            "Kanun teklifleri hazırlama ve müzakere etme",
            "Liderlik ve ikna becerilerini geliştirme",
          ],
          buttons: [
            {
              text: "Detayları Gör",
              href: "#application",
            },
          ],
        },
        {
          id: "s4",
          label: "Gelişim Alanları",
          title: "Kendinizi Kapsamlı Geliştirin",
          items: [
            "Liderlik Gelişimi: Geleceğin yöneticisi olun.",
            "Kritik Düşünme: Karmaşık problemleri çözün.",
            "Topluluk Önünde Konuşma: Etkili iletişim kurun.",
            "Ağ Kurma Fırsatları: Geleceğin liderleriyle tanışın.",
          ],
        },
      ]}
      title="Ana Simülasyon Alanlarımız"
      description="Hukuk, İnsan Hakları ve Siyaset alanlarındaki simülasyonlarımızla geleceğe yön verin. Katılımcılarımız, liderlik becerilerini geliştirirken aynı zamanda kritik düşünme, topluluk önünde konuşma ve yeni bağlantılar kurma fırsatı bulurlar."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Ayşe Yılmaz",
          role: "Hukuk Fakültesi Öğrencisi",
          testimonial: "Hukuk Simülasyonu sayesinde teorik bilgilerimi pratiğe dökme fırsatı buldum. Kariyerime yön veren eşsiz bir deneyimdi.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-man-shirt-jeans-holds-his-arm-his-chin-isolated-white_231208-6143.jpg",
          imageAlt: "Ayşe Yılmaz portresi",
        },
        {
          id: "2",
          name: "Can Demir",
          role: "Siyaset Bilimi Öğrencisi",
          testimonial: "Siyaset Simülasyonu, müzakere becerilerimi inanılmaz geliştirdi. Gelecekteki siyasi kariyerim için mükemmel bir başlangıç oldu.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-student-graduation-cap_93675-133878.jpg",
          imageAlt: "Can Demir portresi",
        },
        {
          id: "3",
          name: "Elif Kaya",
          role: "Uluslararası İlişkiler Mezunu",
          testimonial: "İnsan Hakları Simülasyonu, küresel sorunlara farklı açılardan bakmamı sağladı. Gerçek bir Birleşmiş Milletler deneyimiydi.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-content-mature-business-man-office_1262-2979.jpg",
          imageAlt: "Elif Kaya portresi",
        },
        {
          id: "4",
          name: "Mert Öztürk",
          role: "Lise Öğrencisi",
          testimonial: "Bu simülasyonlar, lisedeyken bile büyük sorumluluklar alabileceğimi gösterdi. Gelecekteki liderlik yolculuğum için harika bir adımdı.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-3354.jpg",
          imageAlt: "Mert Öztürk portresi",
        },
        {
          id: "5",
          name: "Zeynep Arslan",
          role: "Sosyal Bilimler Öğrencisi",
          testimonial: "Katılımcılarla kurduğum bağlar ve edindiğim perspektifler paha biçilmez. Kendimi çok daha donanımlı hissediyorum.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-friends-hug_23-2148576856.jpg",
          imageAlt: "Zeynep Arslan portresi",
        },
      ]}
      title="Başarı Hikayeleri"
      description="Katılımcılarımızın deneyimlerinden ilham alın ve simülasyonlarımızın hayatlarını nasıl değiştirdiğini keşfedin."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      title="Blog ve Makaleler"
      description="Liderlik, hukuk, insan hakları ve siyaset üzerine en güncel makaleler ve analizler."
      blogs={[
        {
          id: "b1",
          category: "Hukuk",
          title: "Yargı Reformları ve Gençlerin Rolü",
          excerpt: "Türkiye'deki yargı reformlarının güncel durumu ve gençlerin bu süreçteki aktif katılımının önemi.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-judges-gavel_1252-733.jpg",
          imageAlt: "Hukuk makalesi görseli",
          authorName: "Prof. Dr. Ali Can",
          authorAvatar: "http://img.b2bpic.net/free-photo/close-up-businessman-with-bruises_1098-1086.jpg",
          date: "15 Mayıs 2024",
        },
        {
          id: "b2",
          category: "İnsan Hakları",
          title: "Dijital Çağda İnsan Hakları İhlalleri",
          excerpt: "Teknolojinin gelişimiyle ortaya çıkan yeni insan hakları sorunları ve çözüm önerileri.",
          imageSrc: "http://img.b2bpic.net/free-photo/person-holding-globe-white-background_23-2148494951.jpg",
          imageAlt: "İnsan hakları makalesi görseli",
          authorName: "Dr. Deniz Akın",
          authorAvatar: "http://img.b2bpic.net/free-photo/young-woman-smiling-while-posing_176474-95622.jpg",
          date: "10 Nisan 2024",
        },
        {
          id: "b3",
          category: "Siyaset",
          title: "Gençlerin Siyasete Katılımı ve Gelecek",
          excerpt: "Gençlerin siyasi süreçlerde daha aktif rol almasının önemi ve bunun toplumsal etkisi.",
          imageSrc: "http://img.b2bpic.net/free-photo/corporate-workers-brainstorming-together_23-2148804566.jpg",
          imageAlt: "Siyaset makalesi görseli",
          authorName: "Doç. Dr. Emre Yıldız",
          authorAvatar: "http://img.b2bpic.net/free-photo/young-man-new-york-city-daytime_23-2149488497.jpg",
          date: "28 Mart 2024",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Simülasyonlara kimler katılabilir?",
          content: "Lise ve üniversite öğrencisi tüm gençler simülasyonlarımıza başvurabilir. Yaş ve sınıf kısıtlamaları simülasyon türüne göre değişebilir.",
        },
        {
          id: "f2",
          title: "Başvuru süreci nasıl işliyor?",
          content: "Web sitemizdeki başvuru formunu doldurarak ilgi alanınıza göre simülasyonlara ön başvuru yapabilirsiniz. Detaylı bilgilendirme e-posta ile yapılacaktır.",
        },
        {
          id: "f3",
          title: "Simülasyonlar online mı, yüz yüze mi yapılıyor?",
          content: "Simülasyonlarımız hem online hem de Türkiye'nin farklı şehirlerinde yüz yüze olarak düzenlenmektedir. Etkinlik takvimimizden detaylara ulaşabilirsiniz.",
        },
        {
          id: "f4",
          title: "Sertifika veriliyor mu?",
          content: "Evet, simülasyonlarımızı başarıyla tamamlayan tüm katılımcılara katılım sertifikası verilmektedir.",
        },
        {
          id: "f5",
          title: "Eğitmenleriniz kimlerdir?",
          content: "Eğitmen kadromuz, alanında uzman akademisyenler, hukukçular, diplomatlar ve siyaset bilimcilerden oluşmaktadır. Kendileri hakkında detaylı bilgiyi Eğitmenler bölümünde bulabilirsiniz.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-surprised-friends-reading-messages_23-2150104900.jpg"
      imageAlt="Soru soran gençlerin bir arada olduğu bir görsel"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="Sıkça Sorulan Sorular"
      description="Platformumuz, simülasyonlarımız ve başvuru süreçleri hakkında merak ettikleriniz."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTen
      useInvertedBackground={false}
      title="Eğitmenlerimiz ve Danışmanlarımız"
      tag="Uzman Kadro"
      membersAnimation="slide-up"
      members={[
        {
          id: "t1",
          name: "Prof. Dr. Ayşe Tunç",
          imageSrc: "http://img.b2bpic.net/free-photo/glad-young-man-with-african-hairstyle-posing-with-arms-crossed-his-office-with-other-employees-male-manager-blue-shirt-smiling-conference-workplace_197531-3748.jpg",
          imageAlt: "Prof. Dr. Ayşe Tunç portresi",
        },
        {
          id: "t2",
          name: "Av. Mehmet Kara",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-it-professional-silicon-valley-company-office-developing-software-apps-happy_482257-136225.jpg",
          imageAlt: "Av. Mehmet Kara portresi",
        },
        {
          id: "t3",
          name: "Doç. Dr. Zeynep Erdem",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-office-with-digital-tablet_1301-6633.jpg",
          imageAlt: "Doç. Dr. Zeynep Erdem portresi",
        },
        {
          id: "t4",
          name: "Dr. Onur Tekin",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-office_23-2147785102.jpg",
          imageAlt: "Dr. Onur Tekin portresi",
        },
        {
          id: "t5",
          name: "Aslı Güneş",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-engineer-using-computer-charts-design-desk-businesswoman-looking-camera-working-with-monitor-project-planning-person-with-corporate-job-company-office_482257-28209.jpg",
          imageAlt: "Aslı Güneş portresi",
        },
      ]}
      memberVariant="card"
    />
  </div>

  <div id="partners" data-section="partners">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Üniversite A",
        "Kurum B",
        "Vakıf C",
        "Sponsor D",
        "Dernek E",
        "Bakanlık F",
        "Konsey G",
      ]}
      title="Destekçilerimiz ve Ortaklarımız"
      description="Geleceğin liderlerini birlikte yetiştiriyoruz. Değerli kurumlarla iş birliği içindeyiz."
      speed={35}
    />
  </div>

  <div id="application" data-section="application">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Türkiye'nin en prestijli genç liderlik simülasyonlarına hemen başvur! Geleceğin karar vericisi sen ol."
      buttons={[
        {
          text: "Hukuk Simülasyonu İçin Başvur",
          href: "#",
        },
        {
          text: "İnsan Hakları Simülasyonu İçin Başvur",
          href: "#",
        },
        {
          text: "Siyaset Simülasyonu İçin Başvur",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/los-angeles-downtown-night-with-urban-buildings-light-trail_649448-4094.jpg"
      imageAlt="Modern bir şehir silüeti"
      logoText="Simülasyon Türkiye"
      columns={[
        {
          title: "Hakkımızda",
          items: [
            {
              label: "Platform",
              href: "#hero",
            },
            {
              label: "Misyonumuz",
              href: "#",
            },
            {
              label: "Değerlerimiz",
              href: "#",
            },
          ],
        },
        {
          title: "Simülasyonlar",
          items: [
            {
              label: "Hukuk",
              href: "#simulations",
            },
            {
              label: "İnsan Hakları",
              href: "#simulations",
            },
            {
              label: "Siyaset",
              href: "#simulations",
            },
          ],
        },
        {
          title: "Kaynaklar",
          items: [
            {
              label: "Blog",
              href: "#blog",
            },
            {
              label: "SSS",
              href: "#faq",
            },
            {
              label: "Eğitmenler",
              href: "#team",
            },
          ],
        },
        {
          title: "Yasal",
          items: [
            {
              label: "KVKK",
              href: "#",
            },
            {
              label: "Gizlilik Politikası",
              href: "#",
            },
            {
              label: "Kullanım Koşulları",
              href: "#",
            },
          ],
        },
        {
          title: "İletişim",
          items: [
            {
              label: "Bize Ulaşın",
              href: "#application",
            },
            {
              label: "Sosyal Medya",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Simülasyon Türkiye. Tüm Hakları Saklıdır."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
