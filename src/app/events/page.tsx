import EventsCTA from "@/components/events/EventsCTA";
import EventsIntro from "@/components/events/EventsIntro";
import UpcomingEvents from "@/components/home/UpcomingEvents";

export default function EventsPage() {
  return (
    <>
      <EventsIntro />
      <UpcomingEvents />
      <EventsCTA />
    </>
  );
}
