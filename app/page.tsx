export default function Home() {
  const banks = [
  {
    name: "ВТБ",
    logo: "/banks/vtb.webp",
    url: "#",
  },
  {
    name: "Альфа-Банк",
    logo: "/banks/alfa.webp",
    url: "#",
  },
  {
    name: "Т-Банк",
    logo: "/banks/tbank.webp",
    url: "#",
  },
  {
    name: "ОТП Банк",
    logo: "/banks/otp.webp",
    url: "#",
  },
  {
    name: "ПСБ",
    logo: "/banks/psb.png",
    url: "#",
  },
  {
    name: "Ренессанс Банк",
    logo: "/banks/rensss.webp",
    url: "#",
  },
  {
    name: "Ак Барс",
    logo: "/banks/akbars.webp",
    url: "#",
  },
  {
    name: "Банк Санкт-Петербург",
    logo: "/banks/spb.png",
    url: "#",
  },
  {
    name: "МТС Банк",
    logo: "/banks/mts.png",
    url: "#",
  },
  {
    name: "Совкомбанк",
    logo: "/banks/sovkom.webp",
    url: "#",
  },
  {
    name: "Ozon Банк",
    logo: "/banks/ozon.svg",
    url: "#",
  },
  {
    name: "Уралсиб",
    logo: "/banks/uralsi.svg",
    url: "#",
  },
  {
    name: "ФОРА-БАНК",
    logo: "/banks/fora.png",
    url: "#",
  },
  {
    name: "Россельхозбанк",
    logo: "/banks/rosss.svg",
    url: "#",
  },
  {
    name: "Рокетбанк",
    logo: "/banks/rocket.svg",
    url: "#",
  },
  {
    name: "УБРиР",
    logo: "/banks/ubrr.svg",
    url: "#",
  },
];

  return (
    <main className="min-h-screen bg-slate-50">

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <div className="text-2xl font-bold text-slate-900">
            💳 CardGuide
          </div>

          <nav className="hidden gap-8 md:flex">
            <a href="#" className="font-medium text-slate-600 hover:text-blue-600">
              Главная
            </a>

            <a href="#banks" className="font-medium text-slate-600 hover:text-blue-600">
              Банки
            </a>
          </nav>
        </div>
      </header>


      <section className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          💳 CardGuide
        </span>

        <h1 className="mt-8 text-5xl font-bold leading-tight text-slate-900">
          Подберите дебетовую
          <br />
          или кредитную карту
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
  16 популярных банков для оформления дебетовых и кредитных карт.
  Сравните предложения, изучите условия обслуживания и выберите подходящий вариант.
</p>

        <a
          href="#banks"
          className="mt-10 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
        >
          Смотреть каталог
        </a>

      </section>


      <section
        id="banks"
        className="mx-auto max-w-7xl px-6 pb-24"
      >

        <div className="mb-12 text-center">
         <h2 className="text-4xl font-bold text-slate-900">
  16 популярных банков
</h2>

          <p className="mt-4 text-lg text-slate-600">
  Каталог популярных банков с возможностью перехода к оформлению дебетовых и кредитных карт.
</p>
        </div>


        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {banks.map((bank) => (
            <div
              key={bank.name}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
            >

              <div className="flex h-24 items-center justify-center rounded-2xl bg-slate-100">
  <img
  src={bank.logo}
  alt={bank.name}
  className={`w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
    bank.name === "ФОРА-БАНК" || bank.name === "ПСБ"
      ? "h-16"
      : "h-12"
  }`}
/>
</div>



              <a
                href={bank.url}
                className="mt-8 block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
              >
                Оформить карту
              </a>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}
