'use client';
import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Sparkles, ShieldCheck, Zap, ArrowUpRight, Menu, X } from 'lucide-react';

type Product = { id: number; title: string; category: string; description: string; price: number; tag: string; icon: string };
const products: Product[] = [
  { id: 1, title: 'Creator Starter Pack', category: 'Дизайн', description: 'Набор шаблонов для личных и творческих проектов.', price: 12, tag: 'Бестселлер', icon: '✳' },
  { id: 2, title: 'Focus Planner', category: 'Планирование', description: 'Цифровой планер для учёбы, задач и привычек.', price: 8, tag: 'Популярное', icon: '▤' },
  { id: 3, title: 'Icon Collection', category: 'Дизайн', description: 'Коллекция лаконичных иконок для интерфейсов.', price: 15, tag: 'Новинка', icon: '◇' },
  { id: 4, title: 'Study Dashboard', category: 'Планирование', description: 'Шаблон рабочего пространства для учебных проектов.', price: 10, tag: 'Выбор Neko', icon: '⌘' },
  { id: 5, title: 'Wallpaper Set', category: 'Графика', description: 'Подборка оригинальных цифровых обоев.', price: 5, tag: 'Новинка', icon: '▧' },
  { id: 6, title: 'Stream Overlay Kit', category: 'Графика', description: 'Графические элементы для оформления трансляций.', price: 18, tag: 'Пакет', icon: '◈' },
];
const categories = ['Все товары', 'Дизайн', 'Планирование', 'Графика'];
export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все товары');
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const filtered = useMemo(() => products.filter(p =>
    (category === 'Все товары' || p.category === category) &&
    (p.title + ' ' + p.description).toLowerCase().includes(query.toLowerCase())
  ), [query, category]);
  const cartProducts = products.filter(p => cart.includes(p.id));
  const total = cartProducts.reduce((s, p) => s + p.price, 0);
  const add = (id: number) => setCart(old => old.includes(id) ? old : [...old, id]);
  return <main className="min-h-screen">
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090d]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-xl font-black">N</span><span className="text-lg font-black tracking-[.18em]">NEKOSTORE</span></a>
        <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex"><a href="#catalog" className="hover:text-white">Каталог</a><a href="#about" className="hover:text-white">О магазине</a><a href="#footer" className="hover:text-white">Контакты</a></nav>
        <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm hover:border-violet-400"><ShoppingBag size={17}/> Корзина <span className="rounded-full bg-violet-500 px-2 py-0.5 text-xs">{cart.length}</span></button>
      </div>
    </header>

    <section className="relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]"/>
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[100px]"/>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_.8fr] md:items-center md:py-28">
        <div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs text-violet-200"><Sparkles size={14}/> DIGITAL GOODS MARKETPLACE</div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.04] tracking-tight md:text-7xl">Твой цифровой мир. <span className="text-violet-400">В одном месте.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-400">Полезные цифровые материалы для творчества, планирования и новых идей.</p>
          <a href="#catalog" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-500 px-6 py-4 font-semibold transition hover:bg-violet-400">Открыть каталог <ArrowUpRight size={18}/></a>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-violet-600/30 to-fuchsia-500/10 blur-2xl"/>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#15131e] p-6 shadow-2xl">
            <div className="flex items-center justify-between"><span className="text-xs tracking-[.2em] text-zinc-500">NEKO / SELECTED</span><span className="h-2 w-2 rounded-full bg-emerald-400"/></div>
            <div className="my-8 grid grid-cols-2 gap-3">
              {['✳','▤','◇','⌘'].map((x,i)=><div key={i} className="grid aspect-square place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-white/[.02] text-5xl text-violet-200">{x}</div>)}
            </div>
            <div className="text-2xl font-bold">Curated digital essentials</div><p className="mt-2 text-sm text-zinc-500">Подборка материалов, которые помогают создавать.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="catalog" className="mx-auto max-w-7xl px-5 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="text-xs font-bold tracking-[.25em] text-violet-300">КАТАЛОГ</p><h2 className="mt-3 text-4xl font-black">Выбери своё</h2><p className="mt-3 text-zinc-500">Демо-каталог — товары и цены можно будет заменить в админ-панели.</p></div>
        <label className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 md:max-w-xs"><Search size={18} className="text-zinc-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти товар..." className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"/></label>
      </div>
      <div className="my-8 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`rounded-full px-4 py-2 text-sm transition ${category===c?'bg-violet-500 text-white':'border border-white/10 text-zinc-400 hover:border-violet-400'}`}>{c}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p=><article key={p.id} className="group rounded-2xl border border-white/10 bg-white/[.025] p-5 transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/[.04]">
        <div className="flex items-start justify-between"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/15 text-3xl text-violet-200">{p.icon}</div><span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-zinc-400">{p.tag}</span></div>
        <p className="mt-6 text-xs text-violet-300">{p.category}</p><h3 className="mt-2 text-xl font-bold">{p.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-zinc-500">{p.description}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-2xl font-black">${p.price.toFixed(2)}</span><button onClick={()=>add(p.id)} disabled={cart.includes(p.id)} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-black transition hover:bg-violet-200 disabled:bg-violet-500/20 disabled:text-violet-200">{cart.includes(p.id)?'Добавлено':'В корзину'}</button></div>
      </article>)}</div>
      {filtered.length===0&&<p className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-zinc-500">Ничего не найдено.</p>}
    </section>

    <section id="about" className="border-y border-white/10 bg-white/[.02]"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-3">
      {[{i:<ShieldCheck/>,t:'Понятно и прозрачно',d:'Чёткие описания и информация о каждом цифровом продукте.'},{i:<Zap/>,t:'Удобный процесс',d:'Каталог и корзина уже готовы к следующему этапу разработки.'},{i:<Sparkles/>,t:'Ничего лишнего',d:'Минималистичный интерфейс, который одинаково удобен на телефоне и компьютере.'}].map(x=><div key={x.t} className="rounded-2xl border border-white/10 p-6"><div className="text-violet-300">{x.i}</div><h3 className="mt-4 text-lg font-bold">{x.t}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{x.d}</p></div>)}
    </div></section>
    <footer id="footer" className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-8 text-xs text-zinc-600 md:flex-row"><span className="font-bold tracking-[.2em] text-zinc-300">NEKOSTORE</span><span>© {new Date().getFullYear()} NekoStore. Demo storefront.</span></footer>

    {cartOpen&&<div className="fixed inset-0 z-50 flex justify-end bg-black/70" onClick={()=>setCartOpen(false)}><aside onClick={e=>e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#111018] p-6"><div className="flex items-center justify-between"><h2 className="text-2xl font-black">Корзина</h2><button onClick={()=>setCartOpen(false)}><X/></button></div>
      {cartProducts.length===0?<p className="mt-12 text-zinc-500">Корзина пока пуста.</p>:<><div className="mt-8 space-y-4">{cartProducts.map(p=><div key={p.id} className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="font-semibold">{p.title}</p><p className="mt-1 text-sm text-zinc-500">${p.price.toFixed(2)}</p></div><button onClick={()=>setCart(c=>c.filter(id=>id!==p.id))} className="text-xs text-rose-300">Удалить</button></div>)}</div><div className="mt-8 flex justify-between text-lg font-bold"><span>Итого</span><span>${total.toFixed(2)}</span></div><button disabled className="mt-6 w-full rounded-xl bg-violet-500/30 px-5 py-4 font-semibold text-violet-200">Оформление — следующий этап</button><p className="mt-3 text-xs leading-5 text-zinc-600">Оплата и выдача пока отключены: подключим после настройки серверной части и поставщика.</p></>}
    </aside></div>}
  </main>;
}
