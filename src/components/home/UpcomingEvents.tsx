"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const events = [
  {
    title: "OKGN Winter Mix & Match Soccer Tournament",
    description:
      "Register individually and we will put you on a team. A fun, friendly day of indoor coed soccer open to all skill levels. 8 a side format, 40 minute games, $20 per player via e-Transfer.",
    date: "Sunday, December 20, 12:00 PM to 8:00 PM",
    location: "Rutland Indoor Soccer Dome, Kelowna",
    image: "/WinterMixMatch.jpg",
    slug: "winter-mix-match-soccer"
  },
  {
    title: "Winter Adult Soccer Tournament Fundraiser",
    description:
      "A holiday indoor tournament bringing the community together to support youth soccer camps. Open to adult players of all experience levels. Balanced teams, competitive games, and a great cause.",
    date: "Sunday, December 28 — 4:00 PM to 8:00 PM",
    location: "Rutland Dome — 705 Rutland Rd North",
    image: "/WinterAdult.jpg",
    slug: "winter-adult-tournament"
  },
  {
  title: "3 on 3 Basketball Tournament and Youth Skills Camp",
  description:
    "A full day of basketball in Kelowna featuring a youth skills camp, a 3 on 3 tournament, cash prizes, and community energy. Adult and high school teams are welcome.",
  date: "Saturday, May 2",
  location: "705 Kitch Road, Kelowna",
  image: "/BasketballTournamentPoster.jpeg",
  slug: "basketball-tournament",
}
];



export default function UpcomingEvents() {
  return (
    <section className="w-full bg-[#f5f5f5] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-6 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#ee3042]">
          Upcoming Events
        </h2>
        <p className="!text-[#7c7c7c] !max-w-2xl !mx-auto !text-base !md:text-lg !leading-relaxed">
          We’re always holding exciting events and everyone is welcome to sign
          up — whether you’re a seasoned player or just getting started. Have
          questions?{" "}
          <span className="text-[#ee3042] font-medium">Reach out anytime!</span>
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow bg-white h-full flex flex-col
            pt-0">
              <div className="relative w-full aspect-[3/4] bg-gray-50">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-[#040404] text-xl font-bold">
                  {event.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col justify-between flex-grow space-y-4">
                <div className="text-[#7c7c7c] text-sm">{event.date}</div>
                <p className="!text-md !text-[#040404]">{event.description}</p>
                <Link href={`/events/${event.slug}`}>
                  <Button className="mt-auto bg-[#ee3042] hover:bg-[#d42a3a] text-white text-sm w-fit self-start">
                    View Event
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
