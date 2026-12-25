/* TPI by WebIT product showcase. Shared by the home, portfolio and workflow automation pages. */
const benefits = [
  "Itemized fiscal receipts through a compatible HDM cash register",
  "Ready-made product lists for shops, cafes, salons and services",
  "Sales by piece or by weight, with change calculated for you",
  "Daily sales and history on the owner’s phone",
];

export default function TpiShowcase({ intro }: { intro: string }) {
  return (
    <section id="tpi" aria-labelledby="tpi-title" className="bg-[#0b0f16] py-16 text-white lg:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#d9b6cb]">
            <span className="h-[6px] w-[6px] bg-[#e86ac6]" />
            Product · Android and Windows
          </span>
          <h2 id="tpi-title" className="mt-6 text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold leading-[1] tracking-[-0.05em]">
            TPI by WebIT
          </h2>
          <p className="mt-5 max-w-[620px] text-[1.02rem] leading-8 text-white/66">{intro}</p>
          <ul className="mt-6 space-y-3">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/66">
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#e86ac6]" />
                <span className="leading-7">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href="https://webit.am/tpi"
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex min-h-[54px] items-center justify-center border border-[rgba(232,106,198,0.28)] bg-[linear-gradient(135deg,#7a1d63_0%,#b8328a_55%,#e86ac6_100%)] px-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-white"
          >
            Explore TPI by WebIT
          </a>
        </div>
        <div className="relative pb-8 pl-[8%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/webbitis/tpi-tablet.webp" alt="TPI by WebIT on a tablet: cafe products with photos and the cart" width={1600} height={1000} loading="lazy" className="h-auto w-full border border-white/10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/webbitis/tpi-phone.webp" alt="TPI by WebIT on an Android phone: selling fruit by weight" width={720} height={1480} loading="lazy" className="absolute bottom-0 left-0 h-auto w-[24%] border border-white/20 shadow-[0_18px_60px_rgba(0,0,0,0.5)]" />
        </div>
      </div>
    </section>
  );
}
