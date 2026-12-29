import React from "react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { TelemetryWidget } from "@/components/telemetry/telemetry-widget";
import { Reveal } from "@/components/ui/reveal";

export function TelemetryPreview() {
  return (
    <section
      id="live"
      className="py-20 md:py-28 border-t border-border bg-surface-2"
    >
      <Container>
        <Reveal>
          <SectionHeading
            monoLabel="05 / LIVE"
            title="Hoạt động trực tiếp"
            description="Dữ liệu đóng góp mã nguồn GitHub và thông số giám sát hạ tầng."
          />

          <TelemetryWidget />
        </Reveal>
      </Container>
    </section>
  );
}
