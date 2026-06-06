"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import ContactText from '@/components/sections/contact/ContactText';
import FooterMedia from '@/components/sections/footer/FooterMedia';

export default function ContactPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              {
                name: "Anasayfa",                id: "hero"},
              {
                name: "Simülasyonlar",                id: "simulations"},
              {
                name: "Başarı Hikayeleri",                id: "testimonials"},
              {
                name: "Blog",                id: "blog"},
              {
                name: "SSS",                id: "faq"},
              {
                name: "Eğitmenler",                id: "team"},
              {
                name: "Ortaklar",                id: "partners"},
              {
                name: "İletişim",                href: "/contact"},
            ]}
            brandName="Simülasyon Türkiye"
          />
        </div>

        <div id="contact-form-section" data-section="contact-form-section">
          <ContactSplitForm
            title="Bize Ulaşın"
            description="Aklınıza takılan her türlü soru için bizimle iletişime geçin. Ekibimiz en kısa sürede size geri dönüş yapacaktır."
            inputs={[
              { name: "name", type: "text", placeholder: "Adınız Soyadınız", required: true },
              { name: "email", type: "email", placeholder: "E-posta Adresiniz", required: true },
              { name: "subject", type: "text", placeholder: "Konu", required: true },
            ]}
            textarea={{ name: "message", placeholder: "Mesajınız", rows: 5, required: true }}
            buttonText="Mesajı Gönder"
            imageSrc="http://img.b2bpic.net/free-photo/people-looking-at-chart-report-discussing-market-analysis_649448-4226.jpg"
            imageAlt="İletişim formunu gösteren görsel"
            mediaPosition="right"
            useInvertedBackground={false}
          />
        </div>

        <div id="contact-info-section" data-section="contact-info-section">
          <ContactText
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            text={`Bize Ulaşın\n\nAdres: Örnek Cad. No: 123, Örnek Mah., İstanbul\nTelefon: +90 212 123 45 67\nE-posta: info@simulasyonturkiye.org`}
            buttons={[
              { text: "Telefon Et", href: "tel:+902121234567" },
              { text: "E-posta Gönder", href: "mailto:info@simulasyonturkiye.org" },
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
                title: "Hakkımızda",                items: [
                  {
                    label: "Platform",                    href: "#hero"},
                  {
                    label: "Misyonumuz",                    href: "#"},
                  {
                    label: "Değerlerimiz",                    href: "#"},
                ],
              },
              {
                title: "Simülasyonlar",                items: [
                  {
                    label: "Hukuk",                    href: "#simulations"},
                  {
                    label: "İnsan Hakları",                    href: "#simulations"},
                  {
                    label: "Siyaset",                    href: "#simulations"},
                ],
              },
              {
                title: "Kaynaklar",                items: [
                  {
                    label: "Blog",                    href: "#blog"},
                  {
                    label: "SSS",                    href: "#faq"},
                  {
                    label: "Eğitmenler",                    href: "#team"},
                ],
              },
              {
                title: "Yasal",                items: [
                  {
                    label: "KVKK",                    href: "#"},
                  {
                    label: "Gizlilik Politikası",                    href: "#"},
                  {
                    label: "Kullanım Koşulları",                    href: "#"},
                ],
              },
              {
                title: "İletişim",                items: [
                  {
                    label: "Bize Ulaşın",                    href: "/contact"},
                  {
                    label: "Sosyal Medya",                    href: "#"},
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
