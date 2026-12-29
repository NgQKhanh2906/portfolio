import React from "react";
import { experienceTimeline } from "@/data/experience";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TimelineItem } from "./timeline-item";

export function ExperienceTimeline() {
  return (
    <section id="journey" className="py-20 md:py-28 bg-bg">
      <Container>
        <Reveal>
          <SectionHeading
            monoLabel="04 / JOURNEY"
            title="Hành trình phát triển"
            description="Kinh nghiệm làm việc, giải thưởng và quá trình học tập."
          />

          <div className="divide-y divide-border/80 border-y border-border">
            {experienceTimeline.map((item, index) => (
              <TimelineItem key={index} item={item} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
