"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Palette } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Portfolio", id: "about" },
            { name: "Services", id: "feature" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Lorenzo Noya"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Healthcare App Designer"
          description="Creating intuitive digital experiences that improve patient care and healthcare workflows"
          tag="UI/UX Designer"
          tagIcon={Palette}
          buttons={[
            { text: "View Portfolio", href: "about" },
            { text: "Get in Touch", href: "contact" }
          ]}
          imageSrc="https://images.pexels.com/photos/8217517/pexels-photo-8217517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Lorenzo Noya's healthcare app designs"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Design Philosophy"
          description={[
            "I specialize in creating healthcare applications that prioritize user experience and patient safety. With over 5 years of experience in healthcare UX design, I understand the unique challenges of medical workflows.",
            "My designs bridge the gap between complex medical processes and intuitive user interfaces, ensuring healthcare professionals can focus on what matters most - patient care."
          ]}
          buttons={[
            { text: "View Case Studies", href: "feature" }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardThree
          title="Healthcare App Expertise"
          description="Specialized design solutions for modern healthcare challenges"
          features={[
            {
              id: "01",
              title: "Patient Portal Design",
              description: "User-friendly interfaces that make healthcare accessible to patients of all ages and technical backgrounds",
              imageSrc: "https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Patient portal interface"
            },
            {
              id: "02",
              title: "Clinical Workflows",
              description: "Streamlined interfaces for healthcare professionals that reduce clicks and improve efficiency",
              imageSrc: "https://images.pexels.com/photos/221185/pexels-photo-221185.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Clinical workflow interface"
            },
            {
              id: "03",
              title: "Healthcare Analytics",
              description: "Data visualization dashboards that present complex medical data in clear, actionable formats",
              imageSrc: "https://images.pexels.com/photos/6519918/pexels-photo-6519918.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Healthcare analytics dashboard"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardThree
          title="What Healthcare Professionals Say"
          description="Feedback from medical professionals who use Lorenzo's designs"
          testimonials={[
            {
              id: "1",
              name: "Dr. Sarah Chen",
              handle: "@drsarahchen",
              testimonial: "Lorenzo's patient portal design reduced our admin calls by 60%. The interface is so intuitive that our elderly patients can navigate it easily.",
              imageSrc: "https://images.pexels.com/photos/8376277/pexels-photo-8376277.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dr. Sarah Chen"
            },
            {
              id: "2",
              name: "Michael Rodriguez",
              handle: "@healthadmin",
              testimonial: "The clinical workflow redesign has transformed our daily operations. Staff efficiency increased dramatically with the new interface.",
              imageSrc: "https://images.pexels.com/photos/18459194/pexels-photo-18459194.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Rodriguez"
            },
            {
              id: "3",
              name: "Dr. Emily Watson",
              handle: "@emilywatsonmd",
              testimonial: "Finally, a healthcare app that healthcare workers actually want to use. Lorenzo understands our pain points perfectly.",
              imageSrc: "https://images.pexels.com/photos/8376277/pexels-photo-8376277.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dr. Emily Watson"
            },
            {
              id: "4",
              name: "James Park",
              handle: "@jparkhealth",
              testimonial: "Working with Lorenzo was seamless. He delivered designs that exceeded our expectations and improved patient satisfaction scores.",
              imageSrc: "https://images.pexels.com/photos/4098254/pexels-photo-4098254.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Park"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Let's Create Better Healthcare Experiences"
          description="Ready to transform your healthcare app? Get in touch to discuss your project and how we can improve patient outcomes through design."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Healthcare Organization",
              required: false
            }
          ]}
          textarea={{
            name: "project",
            placeholder: "Tell me about your healthcare app project...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
          imageSrc="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern design workspace"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                { label: "UI/UX Design", href: "feature" },
                { label: "Healthcare Apps", href: "feature" },
                { label: "User Research", href: "about" }
              ]
            },
            {
              title: "Portfolio",
              items: [
                { label: "Case Studies", href: "feature" },
                { label: "Design Process", href: "about" },
                { label: "Testimonials", href: "testimonial" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Contact", href: "contact" },
                { label: "LinkedIn", href: "https://linkedin.com/in/lorenzo-noya" },
                { label: "Dribbble", href: "https://dribbble.com/lorenzo-noya" }
              ]
            }
          ]}
          copyrightText="© 2025 Lorenzo Noya | Healthcare App Designer"
        />
      </div>
    </ThemeProvider>
  );
}