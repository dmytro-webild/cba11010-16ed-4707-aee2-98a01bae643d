"use client";

import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardDashboard from '@/components/sections/hero/HeroBillboardDashboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Award, CheckCircle, DollarSign, Globe, HelpCircle, Home, Layers, Settings, Sparkles, Star, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmall"
      background="circleGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Poof Sites"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Pricing", id: "pricing" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardDashboard
          title="Professional Web Design & Publishing"
          description="Welcome to Poof Sites. We specialize in creating stunning, functional websites for businesses of all sizes. With 2+ years of experience and proven expertise, we deliver high-quality web solutions at an unbeatable flat rate."
          tag="Web Design Services"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get Started Today", href: "#contact" },
            { text: "Learn More", href: "#about" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          dashboard={{
            title: "Our Track Record",            logoIcon: Globe,
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-hugging-her-pet-dog_23-2149202492.jpg",            imageAlt: "Web design portfolio showcase",            sidebarItems: [
              { icon: Home, active: true },
              { icon: Layers, active: false },
              { icon: Settings, active: false },
            ],
            buttons: [
              { text: "View Portfolio", href: "#services" },
              { text: "Contact Us", href: "#contact" },
            ],
            stats: [
              { title: "Sites Built", values: [25, 35, 45], description: "High-quality projects delivered" },
              { title: "Client Satisfaction", values: [95, 98, 100], valueSuffix: "%", description: "Happy clients achieved" },
              { title: "Years Experience", values: [2, 2, 2], description: "Dedicated expertise in web design" },
            ],
            chartTitle: "Monthly Projects",            chartData: [
              { value: 3 },
              { value: 5 },
              { value: 4 },
              { value: 6 },
              { value: 7 },
            ],
            listTitle: "Recent Deliverables",            listItems: [
              { icon: CheckCircle, title: "Website Design & Development", status: "Completed" },
              { icon: Globe, title: "Domain & Hosting Setup", status: "Active" },
              { icon: Zap, title: "Site Optimization & Launch", status: "Completed" },
            ],
            searchPlaceholder: "Search projects..."}}
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Story"
          tagIcon={Award}
          title="Building Web Solutions That Drive Growth"
          description="Poof Sites was founded with a simple mission: to provide affordable, professional web design and publishing services to businesses that need quality without the premium price tag. Over the past 2 years, we've helped numerous clients establish and improve their online presence with custom-built websites that are both beautiful and functional. Our expertise spans design, development, and deployment—all delivered at a transparent, flat rate of $700 per project."
          metrics={[
            { value: "2+", title: "Years of Web Design Excellence" },
            { value: "$700", title: "Flat Rate Per Project" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/happy-blonde-female-manager-has-conversation-with-male-colleague_273609-4986.jpg"
          imageAlt="Web design success story"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardSixteen
          title="Why Choose Poof Sites Over DIY?"
          description="Professional web design offers advantages that template builders simply cannot match. Our expertise ensures your website stands out."
          tag="Professional vs. DIY"
          tagIcon={TrendingUp}
          negativeCard={{
            items: [
              "Time-consuming design process",              "Limited customization options",              "Poor SEO optimization",              "Unprofessional appearance",              "Technical support unavailable"],
          }}
          positiveCard={{
            items: [
              "Fully custom professional design",              "Complete personalization",              "Built-in SEO best practices",              "Premium, polished appearance",              "Ongoing support & maintenance"],
          }}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Simple, Transparent Pricing"
          description="One flat rate covers everything you need to get your website live. No hidden fees, no surprises."
          tag="Pricing"
          tagIcon={DollarSign}
          tagAnimation="slide-up"
          plans={[
            {
              id: "web-design-publishing",              tag: "Complete Web Solution",              tagIcon: Zap,
              price: "$700",              period: "per site",              description: "Everything included to design, develop, and publish your professional website.",              button: { text: "Get Started", href: "#contact" },
              featuresTitle: "What's Included:",              features: [
                "Custom website design & development",                "Domain setup & configuration",                "Web hosting & deployment",                "Mobile-responsive design",                "Basic SEO optimization",                "Contact form integration",                "SSL certificate & security",                "Site testing & quality assurance"],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Growing Businesses"
          description="From startups to established companies, businesses across various industries rely on Poof Sites for their web presence."
          tag="Client Success"
          tagIcon={Star}
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "E-Commerce Retailers",            "Local Service Providers",            "Creative Agencies",            "Small Business Owners",            "Nonprofit Organizations",            "Professional Consultants",            "Health & Wellness Brands",            "Tech Startups"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our web design services, pricing, and process."
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqs={[
            {
              id: "1",              title: "What is included in the $700 flat rate?",              content: "Our $700 package includes custom website design and development, domain setup, hosting, mobile responsiveness, basic SEO optimization, contact form integration, SSL certificate, and site testing. This is a complete solution to get your business online."},
            {
              id: "2",              title: "How long does it take to build my website?",              content: "Typically, we complete website projects within 1-2 weeks depending on the scope and your feedback responsiveness. We keep you updated throughout the process with regular check-ins."},
            {
              id: "3",              title: "Can I request revisions or changes?",              content: "Absolutely! We offer revision rounds as part of our service. We want you to be completely satisfied with your website before it goes live. Communication is key to getting your vision realized."},
            {
              id: "4",              title: "What payment methods do you accept?",              content: "We accept payments via PayPal. You can send payment to @poofsites on PayPal. Payment is typically required before we begin work or at specific project milestones."},
            {
              id: "5",              title: "Do you provide ongoing support after launch?",              content: "Yes! We provide ongoing support for your website. You can reach us at poofsites@yahoo.com or call 803-848-6793 for any questions or maintenance needs."},
            {
              id: "6",              title: "Can you redesign an existing website?",              content: "Yes, we can redesign and improve existing websites. The $700 rate applies to redesign projects as well. Contact us to discuss your current site and desired improvements."}
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/businesswoman-working-with-technology_329181-19259.jpg"
          imageAlt="Customer support team"
          mediaPosition="left"
          mediaAnimation="slide-up"
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Launch Your Website?"
          description="Get in touch with us today to discuss your web design project. We're excited to help bring your vision to life at our transparent $700 flat rate."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "company", type: "text", placeholder: "Company/Business Name", required: false },
            { name: "phone", type: "tel", placeholder: "Phone Number (Optional)", required: false },
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your website project...",            rows: 5,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/researchers-looking-alternative-energy-souces_23-2149311462.jpg?_wi=1"
          imageAlt="Professional workspace"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Inquiry"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/researchers-looking-alternative-energy-souces_23-2149311462.jpg?_wi=2"
          imageAlt="Professional workspace background"
          logoText="Poof Sites"
          copyrightText="© 2025 Poof Sites. Professional Web Design & Publishing Services."
          columns={[
            {
              title: "Services",              items: [
                { label: "Web Design", href: "#services" },
                { label: "Web Publishing", href: "#services" },
                { label: "Redesigns", href: "#services" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Pricing", href: "#pricing" },
                { label: "Portfolio", href: "#about" },
              ],
            },
            {
              title: "Contact",              items: [
                { label: "Email: poofsites@yahoo.com", href: "mailto:poofsites@yahoo.com" },
                { label: "Phone: 803-848-6793", href: "tel:803-848-6793" },
                { label: "PayPal: @poofsites", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
