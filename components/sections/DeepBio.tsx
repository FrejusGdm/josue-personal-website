"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SmartLink from "@/components/ui/SmartLink";
import { bio } from "@/content/home";

export default function DeepBio() {
  const nowParagraph = bio.paragraphs[2].text;

  return (
    <section className="w-full bg-white border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">

          {/* Left: Portrait - Sticky on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 w-full py-20 md:py-32"
          >
            <div className="md:sticky md:top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src="/josue-headshot/VERT_IMG_5740.png"
                  alt="Josué Godeme"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/5 to-transparent pointer-events-none" />
              </div>
              <p className="mt-4 text-xs font-sans text-neutral-400 text-right"></p>
            </div>
          </motion.div>

          {/* Right: Narrative - Scrolls normally */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8 py-20 md:py-32"
          >
            <div className="space-y-6 font-sans text-lg md:text-xl text-neutral-600 leading-relaxed">
              <p>
                I grew up in <SmartLink href="https://en.wikipedia.org/wiki/Benin" external previewText="A nation in West Africa, known as the birthplace of the Vodun religion and home to the Dahomey Amazons." logo="benin.png">Benin</SmartLink>, a country in West Africa. I ranked first in my national high school diploma (baccalauréat) with the 2nd highest score in the history of the exam in my country. This allowed me to attend <SmartLink href="https://dartmouth.edu" external previewText="An Ivy League research university in Hanover, New Hampshire." logo="dartmouth.png">Dartmouth College</SmartLink>, where I majored in computer science, minored in Chinese, and graduated in 2026. I speak four languages—English, French, Chinese, and Adja. At Dartmouth, I was a <SmartLink href="https://students.dartmouth.edu/fgo/programs/king-scholars" external previewText="Prestigious full-ride scholarship with leadership development for students committed to alleviating poverty." logo="king.png">King Scholar</SmartLink> and a <SmartLink href="https://www.stampsscholars.org/" external previewText="Merit scholarship program supporting leadership, scholarship, and service." logo="stamps.png">Stamps Scholar</SmartLink>. I&apos;m now in Beijing as a <SmartLink href="https://www.schwarzmanscholars.org/scholars/?y=2026" external previewText="A one-year, fully funded master&apos;s program in global affairs at Tsinghua University in Beijing." logo="schwarzman.png">Schwarzman Scholar</SmartLink> at Tsinghua University, and I&apos;m a <SmartLink href="https://www.rhodeshouse.ox.ac.uk/scholar-network/rhodes-scholar-bios/rhodes-scholars-class-of-2027/josue-godeme/" external previewText="The Rhodes Scholarship brings students from around the world to the University of Oxford for graduate study." logo="rhodes.png">Rhodes Scholar-Elect</SmartLink> for West Africa (2027), one of the first two Rhodes Scholars ever from Benin. At Oxford, I hope to pursue a DPhil in computer science.
              </p>
              <p>{bio.paragraphs[1].text}</p>
              <p>
                I built <SmartLink href="/projects/orphi" previewText="My speech-first language learning app — Orphi, live on the App Store.">Orphi</SmartLink>
                {nowParagraph.replace(/^I built Orphi,/, ",")}{" "}
                {bio.nowEdgeClosing}
              </p>
            </div>

            <div className="pt-4">
               <span className="font-display text-2xl text-neutral-900">{bio.signature}</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
