import { useRef } from "react";

function Card({ title, text, imgSrc, link }) {
  return (
    <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-900 dark:border-gray-700 flex-shrink-0 cursor-pointer flex flex-col">
      <a href={link} className="block overflow-hidden rounded-t-lg">
        <img
          className="w-full h-48 object-cover rounded-t-lg"
          src={imgSrc}
          alt={title}
          loading="lazy"
        />
      </a>
      <div className="p-5 flex flex-col flex-grow">
        <a href={link} className="mb-2">
          <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors">
            {title}
          </h5>
        </a>
        <p className="mb-6 font-normal text-gray-600 dark:text-gray-400 flex-grow">
          {text}
        </p>
        <a
          href={link}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-900 transition-colors self-start"
        >
          Read more
          <svg
            className="w-4 h-4 ml-2 rtl:rotate-180"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function CardsGridSection() {
  const scrollRef = useRef(null);
  const scrollAmount = 360;

  function scrollLeft() {
    scrollRef.current?.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  }

  function scrollRight() {
    scrollRef.current?.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }

  const cardsData = [
    {
      title: "Noteworthy technology acquisitions 2021",
      text: "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
      imgSrc: "/docs/images/blog/image-1.jpg",
      link: "#",
    },
    {
      title: "Innovations in race strategy",
      text: "Learn how cutting-edge analytics shape F1 pit stops and tire management.",
      imgSrc: "/docs/images/blog/image-2.jpg",
      link: "#",
    },
    {
      title: "Aerodynamics breakthroughs",
      text: "Discover how small tweaks in car shape make big speed differences.",
      imgSrc: "/docs/images/blog/image-3.jpg",
      link: "#",
    },
  ];

  return (
    <section className="bg-gray-50 dark:bg-gray-800 py-24 px-6">
      <h2 className="text-center text-4xl font-extrabold text-gray-900 dark:text-white mb-12">
        Explore Our Insights
      </h2>

      <div className="relative">
        <button
          onClick={scrollLeft}
          aria-label="Scroll left"
          className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white dark:bg-gray-900 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <svg
            className="w-7 h-7 text-gray-800 dark:text-gray-200"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth px-4 lg:px-8"
        >
          {cardsData.map((card, i) => (
            <Card key={i} {...card} />
          ))}
        </div>

        <button
          onClick={scrollRight}
          aria-label="Scroll right"
          className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white dark:bg-gray-900 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <svg
            className="w-7 h-7 text-gray-700 dark:text-gray-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
