// Run with: node generateShopifyCSV.cjs
const fs = require('fs')

const BASE = 'https://oveyna.com/cdn/shop/files/'

const catalog = [
  {
    category: 'Hoodies & Jackets',
    slug: 'hoodies-jackets',
    products: [
      { name: "Acne Studio's Hoodie",        price: 'Dhs. 296.99', original: null,           img: BASE+'acne-studios-hoodie-white-background.png?v=1775683933' },
      { name: 'AP Jacket',                   price: 'Dhs. 227.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-10-16at1.22.39PM.png?v=1775683974' },
      { name: 'AP Jacket',                   price: 'Dhs. 227.99', original: 'Dhs. 467.99',  img: BASE+'16DB0E09-1CF7-4A85-B788-9340ABE7A761.webp?v=1775683974' },
      { name: 'AP Jacket',                   price: 'Dhs. 227.99', original: null,            img: BASE+'Screenshot2025-06-03at2.37.09AM.png?v=1775683974' },
      { name: 'AS Hoodie',                   price: 'Dhs. 296.99', original: null,            img: BASE+'black-hoodie-white-background.png?v=1775683980' },
      { name: 'Burberry Jacket',             price: 'Dhs. 205.99', original: null,            img: BASE+'Screenshot2025-06-03at2.32.45AM.png?v=1775683995' },
      { name: 'Burberry Jacket',             price: 'Dhs. 205.99', original: null,            img: BASE+'Screenshot2025-06-03at2.31.10AM.png?v=1775683994' },
      { name: 'Corteiz C Star Hoodie',       price: 'Dhs. 176.99', original: null,            img: BASE+'Screenshot2025-06-03at3.33.42PM.png?v=1775684036' },
      { name: 'Corteiz C Star Hoodie',       price: 'Dhs. 176.99', original: null,            img: BASE+'Screenshot2025-06-03at3.34.47PM.png?v=1775684036' },
      { name: 'AP Cardigan',                 price: 'Dhs. 262.99', original: null,            img: BASE+'Screenshot2026-03-29at12.03.23AM.png?v=1775683967' },
      { name: 'AP Cardigan',                 price: 'Dhs. 262.99', original: null,            img: BASE+'Screenshot2026-03-29at12.01.23AM.png?v=1775683967' },
      { name: 'Denim Tears Hoodie',          price: 'Dhs. 170.99', original: null,            img: BASE+'Screenshot2025-06-03at12.42.28AM.png?v=1775684070' },
      { name: 'Denim Tears Hoodie',          price: 'Dhs. 170.99', original: null,            img: BASE+'Screenshot2025-06-03at2.28.20AM.png?v=1775684070' },
      { name: 'Denim Tears Hoodie',          price: 'Dhs. 170.99', original: null,            img: BASE+'Screenshot2025-06-03at2.26.08AM.png?v=1775684070' },
      { name: 'Denim Tears Hoodie',          price: 'Dhs. 170.99', original: null,            img: BASE+'Screenshot2025-06-08at1.26.53PM.png?v=1775684071' },
      { name: 'Denim Tears Hoodie',          price: 'Dhs. 170.99', original: null,            img: BASE+'Screenshot2025-06-03at2.29.46AM.png?v=1775684076' },
      { name: 'Essentials Hoodie',           price: 'Dhs. 205.99', original: null,            img: BASE+'Screenshot2025-06-03at2.24.47AM.png?v=1775684097' },
      { name: 'Lacoste Hoodie',              price: 'Dhs. 227.99', original: null,            img: BASE+'Screenshot2025-06-03at12.59.13AM.png?v=1775684153' },
      { name: 'Lacoste Hoodie',              price: 'Dhs. 227.99', original: null,            img: BASE+'Screenshot2025-06-03at1.00.36AM.png?v=1775684152' },
      { name: 'Moncler Puffer Jacket',       price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.23.23PM.png?v=1775684208' },
      { name: 'Moncler Puffer Jacket',       price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.22.46PM.png?v=1775684208' },
      { name: 'Nike Tech Jacket',            price: 'Dhs. 159.99', original: null,            img: BASE+'Screenshot2025-06-03at1.03.24AM.png?v=1775684215' },
      { name: 'Nike Tech Jacket',            price: 'Dhs. 159.99', original: null,            img: BASE+'Screenshot2025-06-03at1.01.54AM.png?v=1775684215' },
      { name: 'Ralph Lauren Bear Hoodie',    price: 'Dhs. 262.99', original: null,            img: BASE+'Screenshot2025-10-12at10.35.48PM.png?v=1775684235' },
      { name: 'Ralph Lauren Bear Hoodie',    price: 'Dhs. 262.99', original: null,            img: BASE+'Screenshot2025-10-12at10.34.49PM.png?v=1775684235' },
      { name: 'Puffer Jacket',               price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.04.14PM.png?v=1775684235' },
      { name: 'Puffer Jacket',               price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.03.42PM_74281b67-7b78-4061-9397-a248a58080ef.png?v=1775684236' },
      { name: 'Ralph Lauren Hoodie',         price: 'Dhs. 250.99', original: null,            img: BASE+'Screenshot2025-10-12at11.02.09PM.png?v=1775684249' },
      { name: 'Ralph Lauren Hoodie',         price: 'Dhs. 250.99', original: null,            img: BASE+'Screenshot2025-10-12at10.58.39PM.png?v=1775684249' },
      { name: 'Ralph Lauren Hoodie',         price: 'Dhs. 250.99', original: null,            img: BASE+'Screenshot_2025-10-12_at_10.59.55_PM.png?v=1775684249' },
      { name: 'Ralph Lauren Jacket',         price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-03at12.39.12AM.png?v=1775684256' },
      { name: 'Ralph Lauren Jacket',         price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-10-04at6.48.19PM.png?v=1775684256' },
      { name: 'Ralph Lauren Jacket',         price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-03at2.13.07AM.png?v=1775684256' },
      { name: 'Ralph Lauren Jacket',         price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-03at2.14.23AM.png?v=1775684256' },
      { name: 'Ralph Lauren Jacket',         price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-03at2.11.54AM.png?v=1775684256' },
      { name: 'Stone Island Hoodie',         price: 'Dhs. 148.99', original: null,            img: BASE+'Screenshot2025-06-03at1.56.53AM.png?v=1775684298' },
      { name: 'Stone Island Hoodie',         price: 'Dhs. 148.99', original: null,            img: BASE+'Screenshot2025-06-03at1.55.53AM.png' },
      { name: 'Stone Island Hoodie',         price: 'Dhs. 148.99', original: null,            img: BASE+'Screenshot2025-06-03at1.54.34AM.png' },
      { name: 'Stone Island Zip Up Jacket',  price: 'Dhs. 159.99', original: null,            img: BASE+'Screenshot2025-06-03at1.48.01AM.png' },
      { name: 'Stone Island Zip Up Jacket',  price: 'Dhs. 159.99', original: null,            img: BASE+'Screenshot2025-06-03at1.49.12AM.png' },
      { name: 'Synaworld Hoodie',            price: 'Dhs. 165.99', original: null,            img: BASE+'Screenshot2025-06-03at1.05.04AM.png' },
      { name: 'Synaworld Hoodie',            price: 'Dhs. 165.99', original: null,            img: BASE+'Screenshot2025-06-03at1.42.46AM.png' },
      { name: 'Synaworld Hoodie',            price: 'Dhs. 165.99', original: null,            img: BASE+'Screenshot2025-06-03at1.44.07AM.png' },
      { name: 'Synaworld Hoodie',            price: 'Dhs. 165.99', original: null,            img: BASE+'Screenshot2025-06-03at1.45.04AM.png' },
      { name: 'Synaworld Hoodie',            price: 'Dhs. 165.99', original: null,            img: BASE+'Screenshot2025-06-03at1.46.57AM.png' },
      { name: 'The North Face Puffer Jacket',price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.25.25PM.png' },
      { name: 'The North Face Puffer Jacket',price: 'Dhs. 341.99', original: null,            img: BASE+'Screenshot2025-11-21at2.26.25PM.png' },
    ],
  },
  {
    category: 'Shoes',
    slug: 'shoes',
    products: [
      { name: 'Yeezy Slides',               price: 'Dhs. 120.99', original: 'Dhs. 258.99',  img: BASE+'Screenshot2025-06-03at1.21.49PM.png?v=1775684366' },
      { name: 'Yeezy Slides',               price: 'Dhs. 120.99', original: 'Dhs. 258.99',  img: BASE+'Screenshot2025-10-06at9.09.48AM.png?v=1775684366' },
      { name: 'Timberlands',                price: 'Dhs. 228.99', original: 'Dhs. 479.99',  img: BASE+'Screenshot2025-06-03at1.23.09PM.png?v=1775684353' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.18.16PM.png?v=1775684332' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.17.09PM.png?v=1775684331' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.08.15PM.png?v=1775684332' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.19.53PM.png?v=1775684325' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot_2026-03-21_at_5.20.41_PM.png?v=1775684325' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 422.99', original: 'Dhs. 877.99',  img: BASE+'F6C68441-F0D7-4833-BA8C-6C2E702F382C.png?v=1775684324' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.21.23PM.png?v=1775684325' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.19.07PM.png?v=1775684325' },
      { name: 'Superstar Sneaker',          price: 'Dhs. 416.99', original: 'Dhs. 865.99',  img: BASE+'Screenshot2026-03-21at5.15.38PM.png?v=1775684319' },
      { name: 'Red Bottoms',                price: 'Dhs. 399.99', original: 'Dhs. 849.99',  img: BASE+'Screenshot2026-04-11at9.31.57PM.png?v=1776470389' },
      { name: 'Red Bottoms',                price: 'Dhs. 399.95', original: 'Dhs. 899.99',  img: BASE+'Screenshot2026-04-11at9.25.16PM.png?v=1776470388' },
      { name: 'OPYUM Sandals',              price: 'Dhs. 382.99', original: 'Dhs. 795.99',  img: BASE+'Screenshot_2026-04-11_at_9.34.25_PM.png?v=1776470395' },
      { name: 'Nike TNs',                   price: 'Dhs. 200.99', original: 'Dhs. 422.99',  img: BASE+'Screenshot2025-06-03at1.27.23PM.png?v=1775684222' },
      { name: 'Nike TNs',                   price: 'Dhs. 200.99', original: 'Dhs. 422.99',  img: BASE+'Screenshot2025-06-03at1.26.12PM.png?v=1775684221' },
      { name: 'Nike TNs',                   price: 'Dhs. 200.99', original: 'Dhs. 422.99',  img: BASE+'Screenshot2025-06-03at1.28.18PM.png?v=1775684222' },
      { name: 'Nike TNs',                   price: 'Dhs. 200.99', original: 'Dhs. 422.99',  img: BASE+'Screenshot2025-06-03at1.24.28PM.png?v=1775684222' },
      { name: 'Nike Air Forces',            price: 'Dhs. 188.99', original: 'Dhs. 397.99',  img: BASE+'Screenshot2025-06-03at1.12.37PM.png?v=1775684215' },
      { name: 'Nike Air Forces',            price: 'Dhs. 188.99', original: 'Dhs. 397.99',  img: BASE+'Screenshot2025-06-03at1.11.32PM.png' },
      { name: 'LV Trainers',                price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.29.09PM.png' },
      { name: 'LV Skates',                  price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.33.08PM.png' },
      { name: 'LV Skates',                  price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.31.49PM.png' },
      { name: 'LV Skates',                  price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.34.25PM.png' },
      { name: 'LV Skates',                  price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.13.46PM.png' },
      { name: 'LV Skates',                  price: 'Dhs. 245.99', original: 'Dhs. 514.99',  img: BASE+'Screenshot2025-06-03at1.30.12PM.png' },
      { name: 'Jordan 4 Yellow Thunder',    price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.19.02PM.png' },
      { name: 'Jordan 4 White Thunders',    price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.17.34PM.png' },
      { name: 'Jordan 4 White Oreos',       price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.16.02PM.png' },
      { name: 'Jordan 4 White Cement',      price: 'Dhs. 200.99', original: 'Dhs. 422.99',  img: BASE+'Screenshot2025-09-30at11.45.35AM_9102031a-18ef-412e-88c3-9e6f479303ed.png' },
      { name: 'Jordan 4 University Blue',   price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.12.43PM.png' },
      { name: 'Jordan 4 Red Thunders',      price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.23.19PM.png' },
      { name: 'Jordan 4 Pure Money',        price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.21.54PM.png' },
      { name: 'Jordan 4 Pine Greens',       price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.09.29PM.png' },
      { name: 'Jordan 4 Military Blues',    price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.08.00PM.png' },
      { name: 'Jordan 4 Military Blacks',   price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.05.18PM.png' },
      { name: 'Jordan 4 Midnight Navy',     price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.48.38AM_d62b1fac-2571-4faf-9b3d-8fa7ade6cb8c.png' },
      { name: 'Jordan 4 Metallic Red',      price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at12.03.29PM.png' },
      { name: 'Jordan 4 Frozen Moments',    price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.57.48AM.png' },
      { name: 'Jordan 4 Bred Reimagined',   price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.56.11AM.png?v=1775684131' },
      { name: 'Jordan 4 Black Cats',        price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.54.43AM.png?v=1775684131' },
      { name: 'Jordan 4 Black Canvas',      price: 'Dhs. 222.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.53.21AM.png?v=1775684132' },
      { name: 'Gat Sneaker',                price: 'Dhs. 359.99', original: 'Dhs. 748.99',  img: BASE+'Screenshot2026-03-29at10.32.41PM.png?v=1775684111' },
      { name: 'Gat Sneaker',                price: 'Dhs. 359.99', original: 'Dhs. 748.99',  img: BASE+'Screenshot2026-03-29at10.30.05PM.png?v=1775684111' },
      { name: 'Gat Sneaker',                price: 'Dhs. 359.99', original: 'Dhs. 748.99',  img: BASE+'Screenshot2026-03-29at10.33.46PM.png?v=1775684111' },
      { name: "Dior B30's",                 price: 'Dhs. 279.99', original: 'Dhs. 584.99',  img: BASE+'Screenshot2025-06-03at1.10.27PM.png?v=1775684097' },
      { name: "Dior B30's",                 price: 'Dhs. 279.99', original: 'Dhs. 584.99',  img: BASE+'Screenshot2025-06-03at1.20.22PM.png?v=1775684097' },
      { name: "Dior B30's",                 price: 'Dhs. 257.99', original: 'Dhs. 539.99',  img: BASE+'Screenshot2025-09-28at2.00.35PM.png?v=1775684097' },
      { name: "Dior B30's",                 price: 'Dhs. 279.99', original: 'Dhs. 584.99',  img: BASE+'Screenshot2025-06-03at12.48.50PM.png?v=1775684090' },
      { name: "Dior B30's",                 price: 'Dhs. 279.99', original: 'Dhs. 584.99',  img: BASE+'Screenshot2025-06-03at1.09.17PM.png?v=1775684090' },
      { name: "Dior B30's",                 price: 'Dhs. 279.99', original: 'Dhs. 584.99',  img: BASE+'Screenshot2025-06-03at1.08.13PM.png?v=1775684090' },
      { name: 'Dior B22',                   price: 'Dhs. 302.99', original: 'Dhs. 631.99',  img: BASE+'Screenshot2025-06-03at1.18.52PM.png?v=1775684090' },
      { name: 'Amiris',                     price: 'Dhs. 257.99', original: 'Dhs. 539.99',  img: BASE+'Screenshot_2025-06-08_at_2.43.13_AM.png?v=1775683968' },
      { name: 'Amiris',                     price: 'Dhs. 257.99', original: 'Dhs. 539.99',  img: BASE+'Screenshot2025-06-03at1.53.55PM.png?v=1775683967' },
      { name: 'Adidas Campus',              price: 'Dhs. 188.99', original: 'Dhs. 397.99',  img: BASE+'Screenshot2025-06-03at2.07.25PM.png?v=1775683940' },
      { name: 'Adidas Campus',              price: 'Dhs. 188.99', original: 'Dhs. 397.99',  img: BASE+'Screenshot2025-06-03at1.56.15PM.png?v=1775683940' },
    ],
  },
  {
    category: 'Polos',
    slug: 'polos',
    products: [
      { name: 'Ralph Lauren Knit Polo',     price: 'Dhs. 227.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-09-30at11.36.29AM.png?v=1775684263' },
      { name: 'Burberry Polo',              price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-02at11.24.34PM.png?v=1775684001' },
      { name: 'Burberry Polo',              price: 'Dhs. 216.99', original: null,            img: BASE+'Screenshot2025-06-02at10.40.20PM.png?v=1775683995' },
      { name: 'Ralph Lauren Polo',          price: 'Dhs. 212.99', original: null,            img: BASE+'Screenshot2025-11-04at4.21.46PM.png?v=1775684270' },
      { name: 'Ralph Lauren Polo',          price: 'Dhs. 212.99', original: null,            img: BASE+'Screenshot2025-06-02at11.18.38PM.png?v=1775684270' },
      { name: 'Ralph Lauren Polo',          price: 'Dhs. 212.99', original: null,            img: BASE+'Screenshot2025-06-02at11.19.39PM.png?v=1775684270' },
      { name: 'Polo Shirt',                 price: 'Dhs. 212.99', original: null,            img: BASE+'Screenshot2025-06-02at11.21.08PM.png?v=1775684235' },
      { name: 'Cable Knit Polo',            price: 'Dhs. 211.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-02at10.23.12PM_da2fcc0b-ee09-4419-bae2-fcf335fadc24.png?v=1776470349' },
      { name: 'Ralph Lauren Knit Polo',     price: 'Dhs. 210.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-02at10.23.12PM.png?v=1775684263' },
      { name: 'Ralph Lauren Knit Polo',     price: 'Dhs. 210.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-02at10.21.27PM.png?v=1775684263' },
      { name: 'Ralph Lauren Knit Polo',     price: 'Dhs. 210.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-02at10.16.58PM.png?v=1775684264' },
      { name: 'Ralph Lauren Knit Polo',     price: 'Dhs. 210.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-02at10.26.40PM.png?v=1775684263' },
      { name: 'Cable Knit Polo',            price: 'Dhs. 210.99', original: 'Dhs. 467.99',  img: BASE+'Screenshot2025-06-08at9.19.01PM_b7df1f57-ac2e-408a-986b-5827f6035a1d.png?v=1775684002' },
      { name: 'Lacoste Polo',               price: 'Dhs. 202.99', original: null,            img: BASE+'Screenshot2025-06-02at11.03.15PM.png?v=1775684160' },
      { name: 'Lacoste Polo',               price: 'Dhs. 193.99', original: null,            img: BASE+'Screenshot2025-06-02at11.03.58PM.png?v=1775684159' },
      { name: 'Lacoste Polo',               price: 'Dhs. 193.99', original: null,            img: BASE+'Screenshot2025-06-02at11.02.15PM.png?v=1775684153' },
      { name: 'Lacoste Polo',               price: 'Dhs. 193.99', original: null,            img: BASE+'Screenshot2025-11-04at3.57.54PM.png?v=1775684153' },
      { name: 'Stone Island Polo',          price: 'Dhs. 188.99', original: null,            img: BASE+'Screenshot2025-06-02at11.17.51PM.png?v=1775684311' },
      { name: 'Stone Island Polo',          price: 'Dhs. 188.99', original: null,            img: BASE+'Screenshot2025-06-02at11.16.33PM.png?v=1775684304' },
      { name: 'Stone Island Polo',          price: 'Dhs. 188.99', original: null,            img: BASE+'Screenshot2025-06-02at10.41.24PM.png?v=1775684304' },
    ],
  },
  {
    category: 'Pants & Shorts',
    slug: 'pants-shorts',
    products: [
      { name: 'Stripped Comfort Pants',     price: 'Dhs. 262.99', original: null,  img: BASE+'F10A63EB-DFA4-404C-94D3-A151AC605A47.png' },
      { name: 'Nike Tech Pants',            price: 'Dhs. 148.99', original: null,  img: BASE+'Screenshot2025-06-02at11.48.19PM.png' },
      { name: 'Essentials Shorts',          price: 'Dhs. 148.99', original: null,  img: BASE+'Screenshot2025-11-04at3.31.13PM.png' },
      { name: 'Corteiz Shorts',             price: 'Dhs. 165.99', original: null,  img: BASE+'Screenshot2025-06-03at12.16.28AM.png' },
      { name: 'Burberry Shorts',            price: 'Dhs. 159.99', original: null,  img: BASE+'Screenshot2025-06-03at5.15.03PM.png' },
      { name: 'Ami Shorts',                 price: 'Dhs. 170.99', original: null,  img: BASE+'Screenshot2025-06-03at12.02.53AM.png' },
      { name: 'Ami Shorts',                 price: 'Dhs. 165.99', original: null,  img: BASE+'Screenshot2025-06-02at11.47.19PM.png' },
      { name: 'Striped Cozy Shorts',        price: 'Dhs. 205.99', original: null,  img: BASE+'420A35B7-3A95-4A39-A832-8A66DBC2C1F8.png' },
      { name: 'Denim Tear Shorts',          price: 'Dhs. 153.99', original: null,  img: BASE+'Screenshot2025-06-02at11.51.13PM.png' },
      { name: 'Ralph Lauren Swim Shorts',   price: 'Dhs. 170.99', original: null,  img: BASE+'Screenshot2025-06-03at5.23.32PM.png' },
      { name: 'LV Swim Shorts',             price: 'Dhs. 159.99', original: null,  img: BASE+'Screenshot2025-06-03at5.28.37PM.png' },
      { name: 'LV Swim Shorts',             price: 'Dhs. 159.99', original: null,  img: BASE+'Screenshot2025-06-03at5.26.20PM.png' },
      { name: 'Linen Shorts',               price: 'Dhs. 193.99', original: null,  img: BASE+'DEC0B7C0-63D3-4D91-A947-5AEB7E6EC58E.png' },
      { name: 'Denim Tears Shorts 2 Pairs', price: 'Dhs. 216.99', original: null,  img: BASE+'583885D7-1104-4396-AE95-EB11FF8C250E.png' },
      { name: 'Ralph Lauren Shorts',        price: 'Dhs. 136.99', original: null,  img: BASE+'Screenshot2025-06-02at11.50.11PM.png?v=1775684277' },
      { name: 'Corteiz Shorts',             price: 'Dhs. 165.99', original: null,  img: BASE+'Screenshot2025-06-02at11.49.15PM.png' },
      { name: 'Corteiz Shorts',             price: 'Dhs. 165.99', original: null,  img: BASE+'Screenshot2025-06-03at12.15.01AM.png' },
      { name: 'Bape Shorts',                price: 'Dhs. 182.99', original: null,  img: BASE+'D4EED1F3-FD43-439D-9933-F7E64CFD816E.png' },
      { name: 'Bape Shorts',                price: 'Dhs. 182.99', original: null,  img: BASE+'F40B5C07-2A04-4CA2-AFA4-FFB25708CBB8.png' },
      { name: 'White Slim Linen Pants',     price: 'Dhs. 227.99', original: null,  img: BASE+'E97D94C3-CC2A-4B9D-AF8B-D2CB999FC952.png' },
      { name: 'Ralph Lauren Pants',         price: 'Dhs. 239.99', original: null,  img: BASE+'Screenshot2025-10-04at7.18.03PM.png?v=1775684270' },
      { name: 'Essential Pants',            price: 'Dhs. 182.99', original: null,  img: BASE+'Screenshot2025-09-29at7.13.24PM.png?v=1775684097' },
      { name: 'Denim Tears Pants',          price: 'Dhs. 170.99', original: null,  img: BASE+'Screenshot2025-09-19at10.43.29AM.png?v=1775684076' },
      { name: 'Creamy Linen Pants',         price: 'Dhs. 239.99', original: null,  img: BASE+'944FC2A7-993D-490B-A97F-2CB661B1FBCF.png?v=1775684056' },
      { name: 'Stripped Cozy Pants',        price: 'Dhs. 205.99', original: null,  img: BASE+'C9F4E7ED-944E-4643-87E9-90A53F0B252D.png?v=1775684318' },
      { name: 'Ralph Lauren Pants',         price: 'Dhs. 239.99', original: null,  img: BASE+'Screenshot2025-10-04at6.51.33PM.png?v=1775684270' },
      { name: 'Denim Tears Pants',          price: 'Dhs. 170.99', original: null,  img: BASE+'Screenshot2025-06-03at12.22.38AM.png?v=1775684077' },
      { name: 'Denim Tears Pants',          price: 'Dhs. 170.99', original: null,  img: BASE+'Screenshot2025-06-03at12.21.29AM.png?v=1775684077' },
    ],
  },
  {
    category: 'Sweaters',
    slug: 'sweaters',
    products: [
      { name: 'Saint Laurent Sweater',          price: 'Dhs. 259.99', original: null,           img: BASE+'Screenshot2025-06-03at12.43.49AM.png?v=1775684297' },
      { name: 'AS Long Sleeve',                 price: 'Dhs. 205.99', original: null,           img: BASE+'Screenshot2026-03-31at10.03.37PM.png?v=1775683987' },
      { name: 'Cole Buxton Sweater',            price: 'Dhs. 188.99', original: null,           img: BASE+'Screenshot2025-06-03at12.55.24AM.png?v=1775684036' },
      { name: 'Bear Sweater',                   price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-06-03at2.21.21AM.png?v=1775683995' },
      { name: 'Stone Island Sweater',           price: 'Dhs. 148.99', original: null,           img: BASE+'Screenshot2025-06-03at1.50.12AM.png?v=1775684311' },
      { name: 'Corteiz Sweater',                price: 'Dhs. 193.99', original: null,           img: BASE+'2C55CFCB-107D-495F-82C5-AA008BD86581.png?v=1775684043' },
      { name: 'Ralph Lauren Cable Knit V-Neck', price: 'Dhs. 250.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-09-28at7.16.16PM.png?v=1775684249' },
      { name: 'Ralph Lauren Cable Knit',        price: 'Dhs. 250.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-06-03at2.17.38AM.png?v=1775684242' },
      { name: 'Bear Sweater',                   price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-06-03at2.22.30AM.png?v=1775683994' },
      { name: 'AP Sweater',                     price: 'Dhs. 251.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-06-03at2.33.46AM_76643eb4-151e-4482-b234-bdd3f97de4dd.png?v=1776470370' },
      { name: 'Cable Knit Sweater',             price: 'Dhs. 251.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-06-03at2.19.01AM_f4fb7b05-2f1a-48ab-ab38-dd0d318c2e6d.png?v=1776470364' },
      { name: 'Stone Island Sweater',           price: 'Dhs. 148.99', original: null,           img: BASE+'Screenshot2025-06-03at1.53.26AM.png?v=1775684311' },
      { name: 'Stone Island Knit Sweater',      price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-11-13at10.07.25PM.png?v=1775684304' },
      { name: 'Stone Island Knit Sweater',      price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-11-13at10.07.40PM.png?v=1775684304' },
      { name: 'Stone Island Knit Sweater',      price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-11-13at10.09.06PM.png?v=1775684304' },
      { name: 'RL Cable Knit Sweater',          price: 'Dhs. 250.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-06-03at2.15.19AM.png?v=1775684290' },
      { name: 'Ralph Lauren Sweater',           price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-06-03at2.09.27AM.png?v=1775684277' },
      { name: 'Ralph Lauren Sweater',           price: 'Dhs. 250.99', original: null,           img: BASE+'Screenshot2025-06-03at2.10.41AM.png?v=1775684277' },
      { name: 'Ralph Lauren Cable Knit V-Neck', price: 'Dhs. 250.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-11-04at12.10.34PM.png?v=1775684249' },
      { name: 'Long Neck Sweater',              price: 'Dhs. 261.99', original: null,           img: BASE+'Screenshot2025-11-13at10.18.20PM.png' },
      { name: 'Long Neck Sweater',              price: 'Dhs. 261.99', original: null,           img: BASE+'Screenshot2025-11-13at10.17.14PM.png' },
      { name: 'Heart Sweater',                  price: 'Dhs. 250.99', original: 'Dhs. 467.99', img: BASE+'Screenshot2025-11-05at7.51.28AM.png' },
      { name: 'Crewneck Cardigan Sweater',      price: 'Dhs. 250.99', original: null,           img: BASE+'A009C8B6-261F-4A02-8ABC-D24198397F72.webp' },
      { name: 'Cole Buxton Sweater',            price: 'Dhs. 188.99', original: null,           img: BASE+'Screenshot2025-06-03at12.57.56AM.png' },
    ],
  },
  {
    category: 'Tees',
    slug: 'tees',
    products: [
      { name: 'Gallery Dept Tee',       price: 'Dhs. 192.99', original: 'Dhs. 380.99', img: BASE+'Screenshot2025-06-02at10.37.07PM.png?v=1775684104' },
      { name: 'Gallery Dept Tee',       price: 'Dhs. 192.99', original: 'Dhs. 380.99', img: BASE+'Screenshot2025-06-02at10.44.50PM.png?v=1775684111' },
      { name: 'Essentials Shirt',       price: 'Dhs. 192.99', original: 'Dhs. 380.99', img: BASE+'Screenshot2025-06-02at11.07.10PM.png?v=1775684103' },
      { name: 'Casablanca Tee',         price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.59.37PM.png?v=1775684029' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.08.34PM.png?v=1775684043' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.10.29PM.png?v=1775684049' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.09.34PM.png?v=1775684050' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.14.10PM.png?v=1775684050' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.15.42PM.png?v=1775684050' },
      { name: 'Corteiz Tee',            price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.13.17PM.png?v=1775684049' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.49.36PM.png?v=1775683947' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.52.15PM.png?v=1775683946' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.51.24PM.png?v=1775683946' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.58.45PM.png?v=1775683953' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.56.00PM.png?v=1775683953' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.55.06PM.png?v=1775683953' },
      { name: 'Ami Shirt',              price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at10.54.18PM.png?v=1775683953' },
      { name: 'Essentials Shirt',       price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.05.35PM.png?v=1775684104' },
      { name: 'Stone Island T-Shirt',   price: 'Dhs. 199.99', original: 'Dhs. 393.99', img: BASE+'Screenshot2025-06-02at11.26.13PM.png?v=1775684311' },
      { name: 'Denim Tears Shirt',      price: 'Dhs. 205.99', original: 'Dhs. 406.99', img: BASE+'Screenshot2025-06-02at10.43.49PM.png?v=1775684083' },
      { name: 'Denim Tears Shirt',      price: 'Dhs. 205.99', original: 'Dhs. 406.99', img: BASE+'Screenshot2025-06-02at11.28.47PM.png' },
      { name: 'Ami Paris Shirt',        price: 'Dhs. 205.99', original: 'Dhs. 406.99', img: BASE+'Screenshot_2025-06-02_at_10.39.02_PM.png' },
      { name: 'Casablanca Tee',         price: 'Dhs. 211.99', original: 'Dhs. 417.99', img: BASE+'Screenshot2025-06-02at10.34.52PM.png' },
      { name: 'RL T-Shirt',             price: 'Dhs. 211.99', original: 'Dhs. 417.99', img: BASE+'Screenshot2026-03-26at11.13.34PM.png' },
      { name: 'RL T-Shirt',             price: 'Dhs. 211.99', original: 'Dhs. 417.99', img: BASE+'Screenshot2026-03-26at11.11.20PM.png' },
      { name: 'Ami Paris Shirt',        price: 'Dhs. 216.99', original: 'Dhs. 427.99', img: BASE+'Screenshot2025-06-02at10.31.40PM.png' },
      { name: 'RL T-Shirt',             price: 'Dhs. 216.99', original: 'Dhs. 427.99', img: BASE+'Screenshot_2026-03-26_at_10.28.24_PM.png' },
      { name: 'Gallery Dept Tee',       price: 'Dhs. 224.99', original: 'Dhs. 442.99', img: BASE+'Screenshot2025-06-02at10.48.30PM.png' },
      { name: "Acne Studio's T-Shirt",  price: 'Dhs. 236.99', original: 'Dhs. 466.99', img: BASE+'acne-studios-t-shirt-white-background_4d824237-9afb-4474-8abb-9c63fd7f207d.png' },
      { name: 'Bape Tee',               price: 'Dhs. 236.99', original: 'Dhs. 466.99', img: BASE+'Screenshot2025-11-04at12.17.02PM.png' },
      { name: 'Bape Tee',               price: 'Dhs. 236.99', original: 'Dhs. 466.99', img: BASE+'ED20A1D4-2F49-48F8-90F2-2A3236757ABF.png' },
      { name: 'Monte-Carlo T-Shirt',    price: 'Dhs. 323.99', original: 'Dhs. 638.99', img: BASE+'Screenshot2026-03-21at5.34.52PM.png' },
      { name: 'Monte-Carlo T-Shirt',    price: 'Dhs. 323.99', original: 'Dhs. 638.99', img: BASE+'Screenshot2026-03-21at5.28.43PM.png' },
      { name: 'Amalfi Limone T-Shirt',  price: 'Dhs. 342.99', original: 'Dhs. 675.99', img: BASE+'Screenshot2026-03-21at5.39.25PM.png' },
      { name: 'Amalfi Limone T-Shirt',  price: 'Dhs. 342.99', original: 'Dhs. 675.99', img: BASE+'Screenshot2026-03-21at5.37.54PM.png' },
      { name: 'Notre T-Shirt',          price: 'Dhs. 342.99', original: 'Dhs. 675.99', img: BASE+'Screenshot2026-03-21at11.27.34PM_ed62410a-4c26-4019-bdc5-45ad39a6f819.png' },
    ],
  },
  {
    category: 'Hats',
    slug: 'hats',
    products: [
      { name: 'LP Cap',    price: 'Dhs. 216.99', original: null, img: BASE+'Screenshot2026-04-16at6.13.17PM.png' },
      { name: 'Gucci Hat', price: 'Dhs. 153.99', original: null, img: BASE+'82D14D27-F4A3-4038-9178-F880D1A5BD0D.webp' },
      { name: 'Gucci Hat', price: 'Dhs. 153.99', original: null, img: BASE+'IMG-0887.webp' },
      { name: 'LP Cap',    price: 'Dhs. 216.99', original: null, img: BASE+'Screenshot2026-04-02at2.13.24PM.png' },
      { name: 'Gucci Hat', price: 'Dhs. 153.99', original: null, img: BASE+'50AC4714-3CDC-4715-B13F-FE5C1DBB5DA7.webp' },
      { name: 'LP Cap',    price: 'Dhs. 216.99', original: null, img: BASE+'Screenshot2026-04-02at2.13.07PM.png' },
      { name: 'LP Cap',    price: 'Dhs. 216.99', original: null, img: BASE+'Screenshot2026-04-02at2.13.44PM_01b93538-8bf2-4d89-a2e1-61b4762a9116.png' },
      { name: 'LP Cap',    price: 'Dhs. 216.99', original: null, img: BASE+'Screenshot2026-04-02at2.13.58PM.png' },
    ],
  },
  {
    category: 'Accessories',
    slug: 'accessories',
    products: [
      { name: 'Card Holder',          price: 'Dhs. 149.99', original: null,           img: BASE+'66BC6E80-5F20-458D-9FF4-B67E44DF0230.jpg' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'25537EC4-BDDD-409F-BE55-A10C61A754FB_7406f4dc-e138-42d1-94e3-d86dbe67bde7.jpg' },
      { name: 'Phone Case',           price: 'Dhs. 227.99', original: null,           img: BASE+'Screenshot_2026-03-21_at_6.02.06_PM.png' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'D5B2C649-8A79-4CD5-ABF6-51F1D9444AD9.jpg' },
      { name: 'LV Bracelet',          price: 'Dhs. 142.99', original: null,           img: BASE+'1B1E5B24-7B2B-4EDE-ABFB-4ABCC2A9DAA2.webp' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'15DCF241-C77C-4D01-9CAA-182093FF8492.jpg' },
      { name: 'Van Cleef Bracelet',   price: 'Dhs. 148.99', original: null,           img: BASE+'9BF1D81E-E49B-4077-9AB4-D4A6C57B2181.webp' },
      { name: 'Van Cleef Bracelet',   price: 'Dhs. 148.99', original: null,           img: BASE+'D4CB7948-69E7-480F-9C90-B9CE732E1FC3.webp' },
      { name: 'LV Bracelet',          price: 'Dhs. 142.99', original: null,           img: BASE+'1B2C8EB3-C971-404C-8A5F-35EC55F7A6AF.webp' },
      { name: 'Phone Case',           price: 'Dhs. 227.99', original: null,           img: BASE+'Screenshot2026-03-21at6.03.22PM.png' },
      { name: 'Phone Case (RIMOWA)',  price: 'Dhs. 227.99', original: null,           img: BASE+'Screenshot2026-03-21at6.01.25PM.png' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'828140A6-4482-4EFF-A460-0E9AD9C52947.jpg' },
      { name: 'Card Holder',          price: 'Dhs. 279.99', original: null,           img: BASE+'Screenshot2026-04-02at2.07.40PM.png' },
      { name: 'Card Holder',          price: 'Dhs. 149.99', original: 'Dhs. 311.99', img: BASE+'BDAD643F-DE01-4C6E-A1EB-E1BF2BA69388.png' },
      { name: 'Gucci Wallet',         price: 'Dhs. 148.99', original: null,           img: BASE+'7240A429-D088-49CE-BE65-046E47BAA1C3.webp' },
      { name: 'Gucci Wallet',         price: 'Dhs. 148.99', original: null,           img: BASE+'E3F75E4B-795D-4183-A9DF-6803881AFE32.jpg' },
      { name: 'Van Cleef Bracelet',   price: 'Dhs. 148.99', original: null,           img: BASE+'36DFC2CD-F92C-4694-B4E4-E798DF17CEB3.webp' },
      { name: 'Van Cleef Bracelet',   price: 'Dhs. 148.99', original: null,           img: BASE+'84F05AF2-73EC-45EF-93E8-2064D772B0A7.webp' },
      { name: 'LV Bracelet',          price: 'Dhs. 142.99', original: null,           img: BASE+'AACB7D92-BC9A-48E0-B8DB-A5088FD539C0.webp' },
      { name: 'LV Bracelet',          price: 'Dhs. 142.99', original: null,           img: BASE+'71165613-EC6A-4198-953C-E9A80C1FFBAA.webp' },
      { name: 'Phone Case',           price: 'Dhs. 227.99', original: null,           img: BASE+'Screenshot2026-03-21at6.02.41PM.png' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'8D34BF5C-AEC4-4EEB-A889-77EC1B38457B.jpg' },
      { name: 'Card Holder',          price: 'Dhs. 279.99', original: null,           img: BASE+'Screenshot2026-04-02at2.07.49PM.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'8D270BE8-D663-4B41-8CE7-4FC46BCBD8FA.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'FullSizeRender_853e52df-453b-4f2a-ad20-7cc91dceddf4.jpg' },
      { name: 'YSL Card Holder',      price: 'Dhs. 149.99', original: 'Dhs. 311.99', img: BASE+'5BF3EA31-F16B-4E0E-9E37-945FA8ED8E1F.webp' },
      { name: 'YSL Card Holder',      price: 'Dhs. 149.99', original: 'Dhs. 311.99', img: BASE+'3F75C84B-7EA9-41E6-977F-359A9E25CB46.webp' },
      { name: 'YSL Card Holder',      price: 'Dhs. 149.99', original: 'Dhs. 311.99', img: BASE+'IMG-0850.png' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'B91CB9A2-58A1-4277-B618-3BFC6CFCAFB4.jpg' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'8DEE7273-CEF3-475D-93C1-C6237E4D3ECC.jpg' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'A11DD75F-20C3-4BF9-9CBA-1165F9BCCD1F.jpg' },
      { name: 'LV Card Holder',       price: 'Dhs. 149.99', original: null,           img: BASE+'ADA9B1F7-10A3-407D-8A83-15B115A68933.jpg' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: 'Dhs. 311.99', img: BASE+'E6868FA2-B4D5-455E-B062-C85C80A07371.png' },
      { name: 'Card Holder',          price: 'Dhs. 149.99', original: null,           img: BASE+'3426C52C-372A-42C9-9EF6-7D5368D6946D.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'3AAA30AB-0E7A-478B-A145-82905D813CE5.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'85FA2AD5-421B-485D-83B6-F5310F50A491.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'328076B5-1BE3-4F60-9407-7E65641DA043.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'065C7B5D-B91B-4EC9-8C7B-305AF58E1A97.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'C8A86A2E-7013-4033-95B0-0882A31FA06B.png' },
      { name: 'Card Holder (Goyard)', price: 'Dhs. 149.99', original: null,           img: BASE+'DAFF8A52-924A-4EB5-90E2-D025713C4C7A.png' },
    ],
  },
]

// ─── Helpers ────────────────────────────────────────────────────────────────

function parsePrice(str) {
  return parseFloat(str.split(' ').pop().replace(/,/g, ''))
}

function makeHandle(slug, name) {
  return `${slug}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function getSizes(slug) {
  if (slug === 'shoes') return ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12']
  if (slug === 'hats' || slug === 'accessories') return ['One Size']
  return ['S', 'M', 'L', 'XL']
}

function escapeCSV(val) {
  if (val === null || val === undefined) return ''
  const str = String(val)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

// ─── Build CSV rows ──────────────────────────────────────────────────────────

const header = [
  'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Type', 'Tags',
  'Published', 'Option1 Name', 'Option1 Value',
  'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Qty',
  'Variant Inventory Policy', 'Variant Fulfillment Service',
  'Variant Price', 'Variant Compare At Price',
  'Variant Requires Shipping', 'Variant Taxable',
  'Image Src', 'Image Position', 'Status'
]

const rows = [header]
let totalProducts = 0

for (const cat of catalog) {
  const sizes = getSizes(cat.slug)

  // Track handle counts to make each product unique
  const handleCount = {}

  for (const p of cat.products) {
    const baseHandle = makeHandle(cat.slug, p.name)

    // Ensure unique handle per product
    handleCount[baseHandle] = (handleCount[baseHandle] || 0) + 1
    const handle = handleCount[baseHandle] === 1
      ? baseHandle
      : `${baseHandle}-${handleCount[baseHandle]}`

    const price = parsePrice(p.price)
    const compareAt = p.original ? parsePrice(p.original) : ''
    totalProducts++

    // First row: title + first variant + image
    rows.push([
      handle, p.name, '', 'AURUM', cat.category, cat.slug,
      'TRUE', 'Size', sizes[0],
      '0', 'shopify', '100', 'continue', 'manual',
      price, compareAt,
      'TRUE', 'FALSE',
      p.img, '1', 'active'
    ])

    // Remaining size variant rows
    for (let i = 1; i < sizes.length; i++) {
      rows.push([
        handle, '', '', '', '', '',
        '', 'Size', sizes[i],
        '0', 'shopify', '100', 'continue', 'manual',
        price, compareAt,
        'TRUE', 'FALSE',
        '', '', ''
      ])
    }
  }
}

const csv = rows.map(r => r.map(escapeCSV).join(',')).join('\n')
fs.writeFileSync('shopify-products.csv', csv, 'utf8')
console.log(`✅ Done! Generated shopify-products.csv`)
console.log(`   ${totalProducts} unique products | ${rows.length} total CSV rows`)
