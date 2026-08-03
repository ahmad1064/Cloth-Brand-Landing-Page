import { useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { ProductCard } from "./components/ProductCard";
import { ReviewCard } from "./components/ReviewCard";

import type { Product } from "./types";

type CartItem = Product & {
  quantity: number;
};

type Collection = {
  title: string;
  description: string;
  image: string;
};

type Review = {
  author: string;
  text: string;
  rating: number;
  avatar: string;
};

const products: Product[] = [
  {
    id: "ps1",
    name: "Summer Satin Dress",
    category: "Top Selling",
    price: "$189",
    description: "A polished silhouette fluid satin finish.",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "ps2",
    name: "Scarlet Evening Gown",
    category: "Top Selling",
    price: "$249",
    description: "A statement for elevated night looks.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpP7yCXm55UatEQWoL81x73pGe0QJShaS3J4hVexBQQGXjxxI0jfYwu29r&s=10",
  },
  {
    id: "ps3",
    name: "Streetstyle Knit Set",
    category: "Top Selling",
    price: "$145",
    description: "Relaxed tailoring with an urban edge.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBI0ZtXY84DYFIUTuSEL2TjByH14HjgpheNyDGaGeBooll6gg6QYBeoSny&s=10",
  },
  {
    id: "ps4",
    name: "Monochrome Trench",
    category: "Top Selling",
    price: "$210",
    description: "A sharp trench with minimalist detailing.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9l6CIpA5hG_3hmHzpbGU4Jdw9SE64jZ5UoMfCxwMqCQ&s",
  },
  {
    id: "ar1",
    name: "Minimal Knit Dress",
    category: "Arrivals",
    price: "$178",
    description: "Soft knit, subtle texture, new-season style.",
    image:
      "https://cdn.wconcept.com/products/resize/632x843/7200556/88/720055688_3.png",
  },
  {
    id: "ar2",
    name: "Bold Red Coat",
    category: "Arrivals",
    price: "$215",
    description: "A bright coat designed for powerful outerwear moments.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFhA7KnFF3HKJfQgQopGkgvo1-arw0Fw9bt8YqLgcbpFAUbRKf4uzv9Z8&s=10",
  },
  {
    id: "ar3",
    name: "Tailored Statement Set",
    category: "Arrivals",
    price: "$225",
    description: "A versatile set for elevated day-to-night dressing.",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "ar4",
    name: "Urban Oversize Jacket",
    category: "Arrivals",
    price: "$195",
    description: "A relaxed silhouette with premium structure.",
    image:
      "https://mediahub.boohoo.com/m5056573282539_black_xl.jpeg?qlt=70&w=549&ssz=true&dpr=1",
  },
];

const collections: Collection[] = [
  {
    title: "Summer",
    description: "Light linens, sculpted tailoring, and warm-weather ease.",
    image:
      "https://thebeanchy.com/cdn/shop/articles/IMG_1459-1_68c7178e-6104-423c-9df6-18c9a3a1f49c.jpg?v=1752831651&width=1100",
  },
  {
    title: "Evening",
    description: "Refined textures and silhouettes for elevated nights out.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Streetstyle",
    description: "Bold layers, graphic details, and wearable attitude.",
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Modern",
    description: "Clean staples with a strong focus on tailored comfort.",
    image:
      "https://images.unsplash.com/photo-1495121605193-b116b5b9c5a8?auto=format&fit=crop&w=900&q=80",
  },
];

const categoryCards = [
  {
    id: "cat1",
    title: "Men",
    price: "From $120",
    description: "Sharp tailoring essentials for day-to-night dressing.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "cat2",
    title: "Women",
    price: "From $135",
    description: "Curated foundations elevated with modern silhouettes.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "cat3",
    title: "New Arrivals",
    price: "From $145",
    description: "Fresh drops in seasonal colorways and premium fabrics.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0r_yV2uKXaWI8GTCAGSIj0Z0kMHkqtruFN9sghh4hABF4jcJZRa-Tmj4&s=10",
  },
];

const reviews: Review[] = [
  {
    author: "Mia",
    text: "The fit is flawless, the fabric feels premium, and the brand energy is unmatched.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
  },
  {
    author: "Jordan",
    text: "Fast delivery and effortless styling. I keep coming back for every launch.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  },
  {
    author: "Avery",
    text: "Classic minimalism with a bold edge. The collection feels very curated.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
  },
];

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [collectionIndex, setCollectionIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({
    full_name: "",
    email: "",
    phone: "",
    service: "Shopping Inquiry",
    preferred_date: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + parseFloat(item.price.replace("$", "")) * item.quantity,
        0,
      ),
    [cartItems],
  );

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const buyNow = (product: Product) => {
    setCheckoutItems([{ ...product, quantity: 1 }]);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const checkoutCart = () => {
    setCheckoutItems(cartItems);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const updateForm = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phoneRegex = /^03\d{9}$/;

    if (
      !formState.full_name ||
      !formState.email ||
      !formState.phone ||
      !formState.message
    ) {
      setFormStatus("Please complete all required fields.");
      return;
    }

    if (!phoneRegex.test(formState.phone)) {
      setFormStatus(
        "Please enter a valid Pakistani phone number starting with 03.",
      );
      return;
    }

    setSubmitting(true);
    setFormStatus("");

    try {
      await emailjs.send(
        "service_34jjhnq",
        "template_4dj3gh8",
        {
          website_name: window.location.origin,
          full_name: formState.full_name,
          email: formState.email,
          phone: formState.phone,
          service: formState.service,
          preferred_date: formState.preferred_date,
          message: formState.message,
        },
        "DQr0Ddb8raJH1KeqC",
      );
      setFormStatus(
        "Your message has been sent successfully. We will contact you soon.",
      );
      setFormState({
        full_name: "",
        email: "",
        phone: "",
        service: "Shopping Inquiry",
        preferred_date: "",
        message: "",
      });
    } catch (error) {
      setFormStatus(
        "Something went wrong while sending your message. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const nextCollection = () =>
    setCollectionIndex((current) => (current + 1) % collections.length);
  const prevCollection = () =>
    setCollectionIndex(
      (current) => (current - 1 + collections.length) % collections.length,
    );

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="relative flex items-center justify-between gap-6">
            <div className="text-lg font-semibold uppercase tracking-[0.35em] text-white sm:text-xl">
              T4E / Clothing
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:border-white/20 hover:bg-white/10 md:hidden"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <span className="sr-only">
                {menuOpen ? 'Close navigation' : 'Open navigation'}
              </span>
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 4L16 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M16 4L4 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
            </button>
            <nav
              id="mobile-menu"
              className={`${
                menuOpen ? 'flex' : 'hidden'
              } absolute inset-x-6 top-full z-30 mt-4 flex-col gap-3 rounded-3xl border border-white/10 bg-black/95 p-6 shadow-xl backdrop-blur-xl md:static md:mt-0 md:flex md:flex-row md:items-center md:gap-6 md:bg-transparent md:border-0 md:p-0 md:shadow-none`}
            >
              <a
                href="#collections"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-white"
              >
                Collections
              </a>
              <a
                href="#top-selling"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-white"
              >
                Top Selling
              </a>
              <a
                href="#arrivals"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-white"
              >
                New Arrivals
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-white"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="flex w-full flex-wrap justify-center gap-3 md:w-auto md:justify-end">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="rounded-full border border-white/10 bg-red-600 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/20 hover:bg-red-700"
            >
              Cart {cartCount > 0 ? `(${cartCount})` : ""}
            </button>
            <button
              type="button"
              onClick={checkoutCart}
              className="rounded-full bg-red-600 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
            >
              Buy Now
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="bg-black px-6 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center space-y-5 text-white lg:items-start lg:text-left">
              <span className="inline-flex rounded-full bg-red-600 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white">
                New Season
              </span>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Wearable luxury Clothes with T4E Brand.
              </h1>
              <p className="max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                A refined collection built for everyday confidence, bold
                styling, and effortless layering. Shop premium essentials
                designed for today’s modern wardrobe.
              </p>
              <div className="flex w-full flex-wrap justify-center gap-5 lg:justify-start">
                <a
                  href="#collections"
                  className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-red-600 px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
                >
                  Shop Collection
                </a>
                <a
                  href="#arrivals"
                  className="inline-flex min-w-[170px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
                >
                  View New Arrivals
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-[0_35px_120px_rgba(255,0,0,0.12)]">
              <div className="aspect-[7/6] w-full overflow-hidden">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5PAGg7zvuyyPbz_oS5qcHlvheMMIBRjb7-TSd3CGl7kiFyqELcjA_zc0r&s=10"
                  alt="Clothing brand highlight"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="collections"
          className="bg-white text-black px-6 py-20 lg:px-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-red-600">
              Our Collection
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Seasonal looks curated for modern dressing.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              Four statement capsules with editorial energy and polished
              finishes for every moment.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {collections.slice(0, 3).map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-[2rem] border border-slate-200/10 bg-slate-950 text-white transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="aspect-[4/5] overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-4 px-6 py-8">
                  <p className="text-sm uppercase tracking-[0.35em] text-red-600">
                    {item.title}
                  </p>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:bg-white/10">
                      Explore
                    </button>
                    <span className="mt-2 inline-block rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300">
                      From $120
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <div className="grid gap-6 sm:grid-cols-3">
              {categoryCards.map((category) => (
                <article
                  key={category.id}
                  className="overflow-hidden rounded-[2rem] border border-slate-200/10 bg-slate-950 text-white transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-slate-900">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-4 px-6 py-8">
                    <div className="flex items-center justify-between">
                      <p className="text-sm uppercase tracking-[0.35em] text-red-600">
                        {category.title}
                      </p>
                      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">
                        {category.price}
                      </p>
                    </div>
                    <p className="text-sm leading-7 text-slate-300">
                      {category.description}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: category.id,
                            name: category.title,
                            category: "Arrivals",
                            price: category.price,
                            image: category.image,
                            description: category.description,
                          })
                        }
                        className="rounded-full border border-red-600 bg-red-600 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          buyNow({
                            id: category.id,
                            name: category.title,
                            category: "Arrivals",
                            price: category.price,
                            image: category.image,
                            description: category.description,
                          })
                        }
                        className="rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-black px-6 py-20 text-white lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-red-600">
              Inspired by Your Passion
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Built around culture, clarity, and elevated fundamentals.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg">
              Minimalism meets premium finishing across every silhouette and
              everyday moment.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center transition hover:-translate-y-1 hover:bg-white/10">
              <p className="text-4xl font-semibold text-white">115</p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-white/60">
                Happy Clients
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center transition hover:-translate-y-1 hover:bg-white/10">
              <p className="text-4xl font-semibold text-white">24</p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-white/60">
                New Arrivals
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center transition hover:-translate-y-1 hover:bg-white/10">
              <p className="text-4xl font-semibold text-white">100%</p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-white/60">
                Satisfaction
              </p>
            </div>
          </div>
        </section>

        <section
          id="top-selling"
          className="bg-white px-6 py-20 text-black lg:px-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-red-600">
              Top Selling
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Best sellers that move fast.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              Discover the standout pieces that customers trust for quality and
              style.
            </p>
          </div>
          <div className="mt-14 grid gap-6 xl:grid-cols-4 lg:grid-cols-2">
            {products
              .filter((item) => item.category === "Top Selling")
              .map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onAddToCart={addToCart}
                  onBuyNow={buyNow}
                />
              ))}
          </div>
        </section>

        <section
          id="arrivals"
          className="bg-black px-6 py-20 text-white lg:px-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-red-600">
              New Arrivals
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Fresh drops with a modern edge.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg">
              Shop the newest pieces designed for effortless layering and bold
              statements.
            </p>
          </div>
          <div className="mt-14 grid gap-6 xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1">
            {products
              .filter((item) => item.category === "Arrivals")
              .map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  inverted
                  onAddToCart={addToCart}
                  onBuyNow={buyNow}
                />
              ))}
          </div>
        </section>

        <section className="bg-white px-6 py-20 text-black lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-red-600">
              Client Reviews
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Loved by our community.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              Our clients praise the fit, quality, and bold direction of every
              drop.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
            {reviews.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="bg-[radial-gradient(circle_at_top,_rgba(255,0,0,0.16),_transparent_40%)] px-6 py-20 text-white lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm uppercase tracking-[0.4em] text-red-600">
                Contact
              </p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                Get in touch for styling, drops, and appointments.
              </h2>
              <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg">
                Fill out the form below and we’ll reply with availability and
                purchase details.
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_0.9fr]">
              <form
                onSubmit={submitForm}
                className="rounded-[2rem] border border-white/10 bg-black/80 p-8 shadow-[0_35px_120px_rgba(255,0,0,0.15)] backdrop-blur-xl"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="space-y-3 text-sm text-white/80">
                    <span>Full Name</span>
                    <input
                      value={formState.full_name}
                      onChange={(event) =>
                        updateForm("full_name", event.target.value)
                      }
                      className="w-full rounded-3xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                      placeholder="John Doe"
                      required
                    />
                  </label>
                  <label className="space-y-3 text-sm text-white/80">
                    <span>Email</span>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(event) =>
                        updateForm("email", event.target.value)
                      }
                      className="w-full rounded-3xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                      placeholder="john@example.com"
                      required
                    />
                  </label>
                  <label className="space-y-3 text-sm text-white/80">
                    <span>Phone</span>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(event) =>
                        updateForm("phone", event.target.value)
                      }
                      className="w-full rounded-3xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                      placeholder="03XXXXXXXXX"
                      pattern="03[0-9]{9}"
                      required
                    />
                  </label>
                  <label className="space-y-3 text-sm text-white/80">
                    <span>Preferred Date</span>
                    <input
                      type="date"
                      value={formState.preferred_date}
                      onChange={(event) =>
                        updateForm("preferred_date", event.target.value)
                      }
                      className="w-full rounded-3xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                    />
                  </label>
                </div>

                <label className="mt-6 block space-y-3 text-sm text-white/80">
                  <span>Service</span>
                  <select
                    value={formState.service}
                    onChange={(event) =>
                      updateForm("service", event.target.value)
                    }
                    className="w-full rounded-3xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                  >
                    <option>Shopping Inquiry</option>
                    <option>Appointment</option>
                    <option>Product Question</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="mt-6 block space-y-3 text-sm text-white/80">
                  <span>Message</span>
                  <textarea
                    value={formState.message}
                    onChange={(event) =>
                      updateForm("message", event.target.value)
                    }
                    className="h-40 w-full rounded-[2rem] border border-white/10 bg-black/70 px-5 py-4 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                    placeholder="Tell us what you need..."
                    required
                  />
                </label>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-red-600 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Send Request"}
                  </button>
                  {formStatus ? (
                    <p className="text-sm text-white/80">{formStatus}</p>
                  ) : null}
                </div>
              </form>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 text-slate-200 shadow-[0_35px_120px_rgba(255,0,0,0.12)]">
                <p className="text-sm uppercase tracking-[0.35em] text-red-600">
                  Need help?
                </p>
                <h3 className="mt-4 text-3xl font-semibold text-white">
                  Book a styling consultation.
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Send us a message and we’ll respond with available dates and
                  product details.
                </p>
                <div className="mt-8 space-y-4 text-sm text-slate-400">
                  <p>
                    <span className="font-semibold text-white">Email:</span>{" "}
                    info@tech4edges.com
                  </p>
                  <p>
                    <span className="font-semibold text-white">Phone:</span> +92
                    327 5792600
                  </p>
                  <p>
                    <span className="font-semibold text-white">Address:</span>{" "}
                    Office 332, Sami Tower, Ring Road, Peshawar Kp, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-[#070707] px-6 py-16 text-slate-300 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="rounded-[2rem] border border-white/5 bg-white/5 p-8 shadow-[0_30px_80px_rgba(255,0,0,0.12)]">
              <p className="text-sm uppercase tracking-[0.35em] text-red-600">
                T4E / Clothing
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                A refined landing page for premium womenswear, built to showcase
                curated collections, social proof, and an elevated boutique
                experience.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/5 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Explore
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li>
                    <a
                      href="#collections"
                      className="transition hover:text-white"
                    >
                      Collections
                    </a>
                  </li>
                  <li>
                    <a
                      href="#top-selling"
                      className="transition hover:text-white"
                    >
                      Top Selling
                    </a>
                  </li>
                  <li>
                    <a href="#arrivals" className="transition hover:text-white">
                      New Arrivals
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition hover:text-white">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div className="rounded-[2rem] border border-white/5 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Connect
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li>info@tech4edges.com</li>
                  <li>+92 327 5792600</li>
                  <li>Peshawar, Pakistan</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} T4E / Clothing. All rights reserved.
          </div>
        </footer>
      </main>

      {cartOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white text-slate-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-red-600">
                  Shopping Cart
                </p>
                <p className="text-2xl font-semibold">
                  {cartCount} item{cartCount === 1 ? "" : "s"} in your cart
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto px-6 py-6">
              {cartItems.length === 0 ? (
                <p className="text-slate-600">No items have been added yet.</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-200/80 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-24 rounded-3xl object-cover"
                        />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm uppercase tracking-[0.25em] text-red-600">
                            {item.category}
                          </p>
                          <p className="mt-2 text-sm text-slate-600">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-slate-950">{`$${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}`}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 border-t border-slate-200/80 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                  Total
                </p>
                <p className="text-2xl font-semibold">
                  ${cartTotal.toFixed(2)}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={checkoutCart}
                  className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {checkoutOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white text-slate-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-red-600">
                  Purchase
                </p>
                <p className="text-2xl font-semibold">Checkout summary</p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="rounded-full border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto px-6 py-6">
              <div className="space-y-4">
                {checkoutItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-200/80 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-3xl object-cover"
                      />
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm uppercase tracking-[0.25em] text-red-600">
                          {item.category}
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold text-slate-950">{`$${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}`}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-slate-200/80 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                  Total
                </p>
                <p className="text-2xl font-semibold">
                  $
                  {checkoutItems
                    .reduce(
                      (sum, item) =>
                        sum +
                        parseFloat(item.price.replace("$", "")) * item.quantity,
                      0,
                    )
                    .toFixed(2)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckoutOpen(false);
                  setCartItems([]);
                }}
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
              >
                Complete Purchase
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
