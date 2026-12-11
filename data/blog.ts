export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  content: string;
  imageUrl?: string;
  author: string;
  /** Shorter title for search results and browser tabs (aim for 60 characters or fewer). */
  seoTitle?: string;
  /** Optional FAQs shown under the article and published as FAQPage structured data. */
  faqs?: { q: string; a: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "What Is a Destoner Machine, and How Is It Different from a Gravity Separator?",
    seoTitle: "What Is a Destoner Machine? How It Works",
    slug: "what-is-a-destoner-machine-how-it-works",
    excerpt: "What is a destoner machine and how does it work? See how it differs from a specific gravity separator and where each fits in your grain cleaning line.",
    publishedAt: "2026-12-11",
    // Placeholder photo. Swap for the Pexels featured image once saved in /public/images/blog/.
    imageUrl: "/images/context/peanut-processing-line.webp",
    author: "Tavasya Engineering",
    faqs: [
      {
        q: "What is a destoner machine?",
        a: "A destoner machine removes stones, glass, lumps of soil and other heavy impurities from grains, pulses, oilseeds and spices. These impurities are often the same size as the product, so a size screen cannot catch them. A destoner separates them by weight instead.",
      },
      {
        q: "How does a destoner machine work?",
        a: "The product is fed onto a vibrating, slightly inclined deck with air moving up through it. The lighter grain lifts slightly and flows down the deck, while the heavier stones stay in contact with the deck and are carried to the other side and out. The vibration and the airflow can be adjusted to suit each product.",
      },
      {
        q: "What is a specific gravity separator?",
        a: "A specific gravity separator grades product by density instead of size. Two kernels can look identical and still differ in weight, because one is plump and the other is shrivelled, hollow or insect-damaged. The machine separates the heavier, sound kernels from the lighter, poorer ones.",
      },
      {
        q: "How does a gravity separator work?",
        a: "Like a destoner, it uses a vibrating deck and air, but it is set up to sort by density. Heavier, sound kernels travel to one side of the deck while lighter kernels and light impurities travel to the other, so you can take off the light fraction as reject and keep a more uniform product.",
      },
      {
        q: "What is the difference between a destoner and a gravity separator?",
        a: "A destoner removes heavy foreign matter such as stones from your product. A specific gravity separator separates the product itself into heavier and lighter kernels, removing underdeveloped, damaged and light material. One cleans out foreign matter, the other improves uniformity and grade.",
      },
      {
        q: "Which products can be cleaned with a destoner?",
        a: "Destoners are used for food grains such as wheat, rice and maize, for pulses and legumes, and for oilseeds and spices. Airflow and vibration should be adjustable, because each product behaves differently on the deck.",
      },
      {
        q: "Do I need both a destoner and a gravity separator?",
        a: "It depends on the problem in your final product. Stones or soil call for a destoner. Light, shrivelled or damaged kernels call for a gravity separator. Many plants use a destoner first and a gravity separator after it. Tell our team what you process and we will recommend a setup.",
      },
    ],
    content: `<p>Stones, dust and light, underdeveloped grain all end up in the same sack if your cleaning line is not set up for them. Two machines do most of the heavy lifting for grains, pulses, oilseeds and spices: the <strong>destoner machine</strong> and the <strong>specific gravity separator</strong>. They look similar and both work with vibration and air, so they are often confused. They solve different problems.</p>

<h2>What is a destoner machine and how does it work?</h2>
<p>A destoner removes stones, glass, lumps of soil and other heavy impurities that are about the same size as your product. A size screen cannot catch these, because they pass through the same openings as the grain.</p>
<p>The product is fed onto a vibrating, slightly inclined deck with air moving up through it. The lighter grain lifts slightly and flows down the deck, while the heavier stones stay in contact with the deck and are carried to the opposite side and out. Adjusting the vibration and the airflow lets you tune the machine to the product you are running.</p>
<p>Use a destoner when your main complaint is <em>stones in the final product</em>. Our <a href="/products/mega-vibro-destoner">Mega Vibro Destoner</a> is built for exactly this: precise removal of stones and dust from grains, pulses, spices and seeds with minimal product loss.</p>

<h2>What is a specific gravity separator?</h2>
<p>A specific gravity separator grades product by <em>density</em> instead of size. Two kernels can look identical and still differ in weight, because one is plump and the other is shrivelled, insect-damaged or hollow.</p>
<p>The deck, the vibration and the air are set so that heavier, sound kernels travel to one side while lighter, poorer kernels travel to the other. You can then take off the light fraction as reject and keep a cleaner, more uniform product.</p>
<p>Use a gravity separator when your complaint is <em>quality and uniformity</em>: underdeveloped grains, light impurities and broken particles that lower the grade. See our <a href="/products/specific-gravity-separator">Specific Gravity Separator</a> for grains, pulses, oilseeds and spices.</p>

<h2>Destoner machine vs gravity separator at a glance</h2>
<table>
  <thead>
    <tr><th>Question</th><th>Destoner</th><th>Specific gravity separator</th></tr>
  </thead>
  <tbody>
    <tr><td>Main job</td><td>Remove stones and other heavy impurities</td><td>Separate light, poor kernels from heavy, sound ones</td></tr>
    <tr><td>Separates by</td><td>Weight difference at similar size</td><td>Density (specific gravity)</td></tr>
    <tr><td>Typical problem it fixes</td><td>Stones and soil clods in the product</td><td>Underdeveloped, damaged or light grain in the product</td></tr>
    <tr><td>What leaves with the reject</td><td>Heavy material</td><td>Light material</td></tr>
  </tbody>
</table>

<h2>Where each machine sits in a cleaning line</h2>
<p>Plants differ, but a common order for incoming raw material looks like this:</p>
<ol>
  <li><strong>Pre-cleaning</strong> removes dust, chaff and light impurities first. A <a href="/products/vibro-pre-cleaner">Vibro Pre Cleaner</a> protects the machines after it from unnecessary load.</li>
  <li><strong>Destoning</strong> takes out the stones before they can damage downstream equipment.</li>
  <li><strong>Gravity separation</strong> removes light and underdeveloped grain for a more uniform lot.</li>
  <li><strong>Grading</strong> sorts the clean product into size grades, for example with a <a href="/products/vibrating-grader">Vibrating Grader</a>.</li>
</ol>
<p>Elevators and conveyors tie the stages together, so the line runs continuously with gentle handling.</p>

<h2>How to choose</h2>
<p>Start from the defect you see in the final product, not from the machine name:</p>
<ul>
  <li>Stones or soil in the product: <strong>destoner</strong>.</li>
  <li>Light, shrivelled or damaged kernels in the product: <strong>specific gravity separator</strong>.</li>
  <li>Both problems, or an unknown mix: <strong>destoner followed by a gravity separator</strong>.</li>
  <li>Mostly dust and chaff: add a <strong>pre-cleaner</strong> in front of both.</li>
</ul>
<p>Also think about the product itself. Wheat, rice, pulses, oilseeds and spices behave differently on the deck, so airflow and vibration need to be adjustable rather than fixed.</p>

<h2>Keep the machines performing</h2>
<ul>
  <li>Feed evenly. A steady, uniform feed gives the best separation.</li>
  <li>Re-tune airflow and vibration when you change product or when the incoming quality changes.</li>
  <li>Keep decks and screens clean, and check them on a regular schedule.</li>
</ul>

<h2>Not sure which machine you need?</h2>
<p>Tell us what you process and what is going wrong in the final product, and our engineers will recommend a setup that fits your line. <a href="/contact">Contact the Tavasya team</a> or call +91 75675 85555.</p>`,
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(b => b.slug === slug);
}
