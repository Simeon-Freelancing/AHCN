import { Banner, NewsCards } from "@/components/blocks";
import { formatDate, getEvents } from "@/lib/content";

export const metadata = { title: "News and Events" };

export default async function NewsAndEvents() {
  const events = await getEvents();
  return (
    <>
      <Banner page="news" colour="indigo" subject="in-cal" theme="onIndigoOrRed" />
      <section className="band white" id="news">
        <h2>News</h2>
        <NewsCards />
      </section>
      <section className="band">
        <h2>Upcoming events</h2>
        {events.length ? (
          <ul className="rows gap">
            {events.map((e) => (
              <li className="event" key={e.slug}>
                <div><p className="when">{formatDate(e.date)}</p><p>{e.place}</p></div>
                <div><h3>{e.name}</h3><p>{e.summary}</p></div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="gap">New events will be listed here.</p>
        )}
      </section>
    </>
  );
}
