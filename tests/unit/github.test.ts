import { afterEach, describe, it, expect, vi } from "vitest";
import { getGitHubTelemetry } from "@/lib/github";

describe("GitHub Telemetry Lib", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns PokeNexus fallback telemetry and null stats when GITHUB_TOKEN is unset", async () => {
    vi.stubEnv("GITHUB_TOKEN", "");

    const data = await getGitHubTelemetry();
    expect(data).toBeDefined();
    expect(data.username).toBe("NgQKhanh2906");
    expect(data.isFallback).toBe(true);
    expect(data.totalContributions).toBeNull();
    expect(data.publicRepos).toBeNull();
    expect(data.followers).toBeNull();

    const pokenexusEvent = data.recentEvents.find(
      (event) => event.repoName === "PokeNexus",
    );
    expect(pokenexusEvent).toBeDefined();
    expect(pokenexusEvent?.url).toBe("https://github.com/Nha-Cong-Dong/PokeNexus");
    expect(data.recentEvents.map((event) => event.repoName)).toEqual([
      "PokeNexus",
      "portfolio",
    ]);
  });
});
