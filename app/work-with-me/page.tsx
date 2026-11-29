import type { Metadata } from "next"
import Link from "next/link"
import Layout from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const EMAIL = "hhleas03@gmail.com"
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Partnership with Hieu")}`

export const metadata: Metadata = {
  title: "Work with me | Nguyen Huy Hieu",
  description:
    "Sponsored posts and reviews of AI agents and dev tools by Nguyen Huy Hieu, software engineer at OPSWAT and founder of TechJobs.vn. Audience: software engineers in Vietnam.",
  alternates: { canonical: "https://greyscope.fyi/work-with-me/" },
  openGraph: {
    title: "Work with Nguyen Huy Hieu",
    description:
      "I try AI agents and dev tools on real engineering work and write about the ones that hold up.",
    type: "profile",
  },
}

const topics = [
  "AI agents and dev tools I've used on real work, with numbers",
  "What those tools can access and how they fail, from a security engineer's point of view",
  "Building TechJobs.vn, a tech job site for Vietnam that runs mostly on AI agents",
  "Security news and what it changes for engineers",
]

const recentPosts = [
  {
    title: "Testing Jev (TypeSafe AI) on 100 real job posts against OpenAI's new decision model",
    href: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7510893938178924544",
  },
  {
    title: "First prize at the TinyFish × Build Stuffs tech exchange, demoing TechJobs.vn",
    href: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7521832807443128321",
  },
  {
    title: "What Anthropic's deputy CISO told security leaders about the next 18 months",
    href: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7521514944693977090",
  },
  {
    title: "Job hunting in tech in Vietnam right now, and why I built TechJobs.vn",
    href: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7509451061829517312",
  },
]

const offers = [
  {
    name: "Sponsored LinkedIn post",
    price: "from $300",
    detail:
      "One post on my personal LinkedIn, written in my own words after I've used the product. Can include a launch, a feature, or a comparison.",
  },
  {
    name: "Hands-on review",
    price: "on request",
    detail:
      "I use the product on real work for about a week, then write a longer post with what worked, what didn't, and the numbers.",
  },
  {
    name: "Affiliate partnership",
    price: "commission",
    detail:
      "For tools I already use. I add your link where I mention the product, on LinkedIn and on this site.",
  },
]

const rules = [
  "I only post about products I've tried myself.",
  "The words and the opinion are mine. You can check the draft for factual errors before it goes live.",
  "I don't take sponsorships from security vendors.",
]

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nguyen Huy Hieu",
  alternateName: "Nguyễn Huy Hiệu",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "OPSWAT" },
  email: `mailto:${EMAIL}`,
  sameAs: ["https://github.com/zohuyhieuzo03", "https://techjobs.vn"],
  knowsAbout: ["AI agents", "Developer tools", "Go", "Kubernetes", "Application security"],
}

export default function WorkWithMe() {
  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">Work with me</p>
          <h1 className="text-4xl font-bold leading-tight mb-6">
            I try AI agents and dev tools on real engineering work, then write about the ones that hold up.
          </h1>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            I&apos;m a software engineer on the Vulnerability Management team at OPSWAT in Ho Chi Minh City, and I
            build TechJobs.vn on the side. If you make a tool for developers and want engineers in Vietnam to hear
            about it from someone who actually used it, send me a note.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={MAILTO}>Email {EMAIL}</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#resume">See my background</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Who reads my posts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                2,100 LinkedIn followers, mostly software engineers in Vietnam, at companies like FPT Software,
                Grab, MoMo, Shopee, NAB and Axon. Posts average about 4,700 impressions.
              </p>
              <p>TechJobs.vn reaches people looking for tech jobs in Vietnam.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">What I write about</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Recent posts</h2>
          <ul className="space-y-3">
            {recentPosts.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 underline underline-offset-4 hover:text-primary"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Ways to work together</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {offers.map((o) => (
              <Card key={o.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{o.name}</CardTitle>
                  <p className="text-sm font-medium text-gray-500">{o.price}</p>
                </CardHeader>
                <CardContent className="text-gray-700 text-sm leading-relaxed">{o.detail}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">How I work</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-8">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            Tell me what the product does, what you&apos;d like covered, and your timing:{" "}
            <a href={MAILTO} className="underline underline-offset-4 hover:text-primary">
              {EMAIL}
            </a>
          </p>
        </div>
      </section>
    </Layout>
  )
}
