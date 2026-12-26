import { Leaf } from "lucide-react";
import Image from "next/image";

function About() {
  return (
    <section className="w-full flex justify-center items-center py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center wrapper">
        {/* =========================================
          Left Section: About Content
          ========================================= */}
        <div className="flex flex-col">
          {/* Section Badge */}
          <span className="w-fit bts text-primary bg-primary/10 px-3 py-1.5 rounded-full uppercase tracking-wider mb-4">
            About Shopery
          </span>

          {/* Main Heading */}
          <h2 className="h2s text-gray-900 leading-tight mb-6">
            Welcome, Let’s Talk About Our Shopery
          </h2>

          {/* Lead Paragraph */}
          <p className="bgr text-gray-700 leading-relaxed mb-5">
            At Shopery, we believe that healthy living starts with what you put on your plate. We
            are dedicated to bringing fresh, 100% organic produce directly from local farms to your
            table, making nutritious food simple, accessible, and enjoyable for every family.
          </p>

          {/* Detailed Paragraphs */}
          <div className="flex flex-col gap-4 mb-8">
            <p className="bmr text-gray-500 leading-relaxed">
              Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi, laoreet ut tempor ac,
              cursus vitae eros. Cras quis ultricies elit. Proin ac lectus arcu. Maecenas aliquet
              vel tellus at accumsan. Donec a eros non massa vulputate ornare. Vivamus ornare
              commodo ante, at commodo felis congue vitae.
            </p>
            <p className="bmr text-gray-500 leading-relaxed">
              Every single product in our catalog is carefully selected from trusted local growers
              who share our commitment to sustainable agriculture. From crisp leafy greens and sweet
              seasonal fruits to pantry staples, we ensure that no harmful pesticides or artificial
              additives ever make their way into your basket.
            </p>
            <p className="bmr text-gray-500 leading-relaxed">
              Beyond delivering exceptional quality, we strive to build a greener community. By
              reducing food miles, supporting family-owned farms, and using eco-friendly packaging,
              Shopery helps you shop consciously while enjoying peak freshness delivered right to
              your doorstep.
            </p>
          </div>

          {/* Key Highlights / Commitments */}
          <div className="flex flex-col gap-3 mb-8">
            {[
              "100% certified organic produce sourced from local farms.",
              "Strict quality checks to ensure peak freshness and natural taste.",
              "Zero artificial preservatives, chemical pesticides, or GMOs.",
              "Eco-friendly packaging and sustainable cold-chain delivery.",
            ].map((point, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-100"
              >
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Leaf className="w-3.5 h-3.5" />
                </span>
                <span className="bmr text-gray-800 font-medium">{point}</span>
              </div>
            ))}
          </div>

          {/* Mini Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
            <div className="flex flex-col">
              <span className="bxm text-primary">25+</span>
              <span className="bsr text-gray-500">Years of Experience</span>
            </div>
            <div className="flex flex-col">
              <span className="bxm text-primary">120+</span>
              <span className="bsr text-gray-500">Local Partner Farms</span>
            </div>
            <div className="flex flex-col">
              <span className="bxm text-primary">15k+</span>
              <span className="bsr text-gray-500">Happy Customers</span>
            </div>
          </div>
        </div>

        {/* =========================================
          Right Section: Image Placeholder
          ========================================= */}
        <div className="relative w-full h-fit sm:h-125 lg:h-fit rounded-2xl overflow-hidden">
          <Image
            src="/images/about-us.png"
            alt="About Shopery"
            width={500}
            height={500}
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
