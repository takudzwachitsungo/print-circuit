import { SITE } from "./site";

export type CategorySlug = (typeof SITE.services)[number]["slug"];
export type ProductBadge = "Popular" | "Fast turnaround" | "New";

export interface Product {
  /** Unique, URL-safe — becomes /shop/<slug>. */
  slug: string;
  name: string;
  category: CategorySlug;
  /** Guide price (USD), or omitted when quoted strictly on request. */
  price?: string;
  /** One line of honest spec shown on the card. */
  blurb: string;
  /** Selectable choices on the product page (one may be chosen). */
  options?: string[];
  /** Path under /public. Leave out to show the branded placeholder. */
  image?: string;
  badge?: ProductBadge;
  /** Shown in the home hero (first two). */
  featured?: boolean;
}

/** Short names for chips and cards ("Printing Services" → "Printing"). */
export const CATEGORY_SHORT: Record<CategorySlug, string> = {
  printing: "Printing",
  "graphic-design-branding": "Design & Branding",
  "signage-advertising": "Signage",
  "stationery-supplies": "Stationery",
  "web-development": "Web",
};

/**
 * The catalogue. Edit names/blurbs/options freely; keep slugs stable once live
 * (they are page URLs and live in visitors' saved quotes). Items without a
 * fixed `price` are quoted on request.
 */
export const PRODUCTS: Product[] = [
  // ── Printing ─────────────────────────────────────────────
  {
    slug: "business-cards",
    name: "Business Cards",
    category: "printing",
    price: "From $15.00",
    blurb: "Single or double-sided on premium card — matte, gloss or spot UV finish.",
    options: ["Matte", "Gloss", "Spot UV"],
    image: "/showcase/business-cards.jpg",
    badge: "Popular",
    featured: true,
  },
  {
    slug: "transparent-business-cards",
    name: "Transparent Business Cards",
    category: "printing",
    price: "$60.00",
    blurb: "Frosted clear translucent PVC business cards for a sleek, modern impression.",
    image: "/products/transparent-business-cards.jpg",
  },
  {
    slug: "foil-embossed-cards",
    name: "Foil & Embossed Business Cards",
    category: "printing",
    price: "From $80.00",
    blurb: "Luxury metallic foil, raised embossed and spot UV foil business cards.",
    options: ["Digital Foil", "Embossed", "Spot UV Foil", "Folded"],
    image: "/products/foil-embossed-cards.jpg",
  },
  {
    slug: "business-card-magnets",
    name: "Business Card Magnets",
    category: "printing",
    price: "$35.00",
    blurb: "Magnetic fridge business cards printed in full colour to keep your brand visible.",
    image: "/products/business-card-magnets.jpg",
  },
  {
    slug: "flyers-brochures",
    name: "Flyers & Brochures",
    category: "printing",
    price: "$20.00",
    blurb: "Promote events, menus and offers — A5, A4 or DL, folded or flat.",
    options: ["A5", "A4", "DL"],
    image: "/showcase/flyers.jpg",
    badge: "Popular",
  },
  {
    slug: "posters-large-format",
    name: "Posters & Large Format",
    category: "printing",
    price: "From $20.00",
    blurb: "Eye-catching posters from A3 up to A0 and beyond, indoor or outdoor.",
    options: ["A3", "A2", "A1", "A0"],
    image: "/products/posters-large-format.jpg",
  },
  {
    slug: "vinyl-banners",
    name: "Vinyl Banners",
    category: "printing",
    price: "From $40.00",
    blurb: "Weatherproof banners for shopfronts, events and fences, any size.",
    options: ["Eyelets", "Pole pockets"],
    image: "/products/vinyl-banners.jpg",
    badge: "Fast turnaround",
    featured: true,
  },
  {
    slug: "mesh-banners",
    name: "Mesh Banners",
    category: "printing",
    price: "$35.00",
    blurb: "Perforated wind-resistant outdoor PVC mesh banners for scaffolding and fences.",
    image: "/products/mesh-banners.jpg",
  },
  {
    slug: "canvas-prints",
    name: "Canvas Prints & Block Mounting",
    category: "printing",
    price: "From $9.99",
    blurb: "Gallery-wrapped stretched canvas and block-mounted prints from A4 up to A0.",
    options: ["A4", "A3", "A2", "A1", "A0", "Block Mounted"],
    image: "/products/canvas-prints.jpg",
  },
  {
    slug: "custom-postcards",
    name: "Custom Postcards",
    category: "printing",
    price: "$15.00",
    blurb: "Full-colour A6 and A5 promotional postcards, foil or standard matte/gloss.",
    options: ["Standard", "Foil finish"],
    image: "/products/custom-postcards.jpg",
  },
  {
    slug: "event-invitations",
    name: "Event Invitations & Cards",
    category: "printing",
    price: "From $0.50",
    blurb: "Custom printed wedding, gala, graduation, corporate and greeting invitation cards.",
    options: ["Corporate Event", "Wedding / Gala", "Greeting Card"],
    image: "/products/event-invitations.jpg",
  },
  {
    slug: "booklets-manuals",
    name: "Booklets & Manuals",
    category: "printing",
    blurb: "Programmes, catalogues and training manuals, stapled or bound.",
    options: ["Saddle-stitched", "Perfect bound"],
    image: "/products/booklets-manuals.jpg",
  },
  {
    slug: "company-profiles",
    name: "Company Profiles",
    category: "printing",
    price: "$49.00",
    blurb: "Bound corporate profiles and brochures designed and printed to spec.",
    image: "/products/company-profiles.jpg",
  },
  {
    slug: "event-programs",
    name: "Event Programs",
    category: "printing",
    price: "$10.00",
    blurb: "Custom conference, church and ceremony programmes printed in full colour.",
    image: "/products/event-programs.jpg",
  },
  {
    slug: "branded-calendars",
    name: "Branded Calendars",
    category: "printing",
    price: "$250.00",
    blurb: "Desk, wall and pocket calendars custom-branded to keep your business visible all year.",
    options: ["Desk calendar", "Wall calendar", "Pocket calendar"],
    image: "/products/branded-calendars.jpg",
  },
  {
    slug: "stickers-labels",
    name: "Stickers & Labels",
    category: "printing",
    price: "$45.00",
    blurb: "Product labels and promo stickers, cut to any shape.",
    options: ["Gloss", "Matte", "Die-cut"],
    image: "/products/stickers-labels.jpg",
    badge: "New",
  },
  {
    slug: "custom-t-shirts",
    name: "Custom T-shirts",
    category: "printing",
    price: "$8.00 – $18.00",
    blurb: "Printed tees for events, teams, uniforms and memorials.",
    options: ["Event", "Company uniform", "Memorial"],
    image: "/products/custom-t-shirts.jpg",
  },
  {
    slug: "branded-merchandise",
    name: "Branded Merchandise",
    category: "printing",
    blurb: "Hoodies, caps and apparel with your logo — for staff, clients and events.",
    options: ["Hoodies", "Caps", "Polo shirts"],
    image: "/products/branded-merchandise.jpg",
  },
  {
    slug: "branded-ceramic-mugs",
    name: "Branded Ceramic Mugs",
    category: "printing",
    price: "$5.00",
    blurb: "Classic white porcelain ceramic mugs printed in crisp full colour.",
    image: "/products/branded-ceramic-mugs.jpg",
  },
  {
    slug: "colour-changing-mugs",
    name: "Magic Colour-Changing Mugs",
    category: "printing",
    price: "$6.00",
    blurb: "Heat-reactive black mugs that reveal your custom artwork with hot drinks.",
    image: "/products/colour-changing-mugs.jpg",
  },
  {
    slug: "branded-beer-mugs",
    name: "16oz Branded Beer Mugs",
    category: "printing",
    price: "$8.00",
    blurb: "Frosted 473ml (16oz) glass beer mugs with custom logo printing.",
    image: "/products/branded-beer-mugs.jpg",
  },
  {
    slug: "branded-umbrellas",
    name: "Branded Umbrellas",
    category: "printing",
    price: "$10.00",
    blurb: "Custom logo-printed umbrellas for outdoor promotions, staff and events.",
    image: "/products/branded-umbrellas.jpg",
  },
  {
    slug: "branded-gift-bags",
    name: "Branded Gift & Shopping Bags",
    category: "printing",
    blurb: "Custom printed carrier and rope-handle gift bags for retail and corporate events.",
    image: "/products/branded-gift-bags.jpg",
  },
  {
    slug: "branded-water",
    name: "Branded Purified Water",
    category: "printing",
    price: "$0.50",
    blurb: "500ml purified still water bottles with waterproof custom-printed labels.",
    image: "/products/branded-water.jpg",
  },
  {
    slug: "silicone-wristbands",
    name: "Silicone Wristbands",
    category: "printing",
    price: "$2.00",
    blurb: "Durable custom-printed silicone wristbands for events, schools and campaigns.",
    image: "/products/silicone-wristbands.jpg",
  },
  {
    slug: "tyvek-wristbands",
    name: "Tyvek Event Wristbands",
    category: "printing",
    price: "$20.00",
    blurb: "Waterproof tamper-evident 19mm Tyvek wristbands for concerts and conferences.",
    image: "/products/tyvek-wristbands.jpg",
  },
  {
    slug: "branded-keychains",
    name: "Branded Keychains",
    category: "printing",
    price: "$2.00 – $4.00",
    blurb: "Custom acrylic, PVC, metal and bottle-opener keyholders with your logo.",
    options: ["Acrylic / PVC", "Metal KH005", "Bottle Opener KC002", "Custom KC001"],
    image: "/products/branded-keychains.jpg",
  },
  {
    slug: "button-badges",
    name: "Custom Button Badges",
    category: "printing",
    price: "$3.50 – $6.50",
    blurb: "Glossy round pin-back button badges for campaigns, schools and events.",
    options: ["25mm", "32mm", "44mm", "58mm", "75mm"],
    image: "/products/button-badges.jpg",
  },
  {
    slug: "branded-polo-shirts",
    name: "Branded Polo Shirts",
    category: "printing",
    price: "From $2.00",
    blurb: "Short-sleeve corporate and team polo shirts with custom logo printing.",
    image: "/products/branded-polo-shirts.jpg",
  },
  {
    slug: "reflective-safety-vests",
    name: "Hi-Viz Reflective Vests & Bibs",
    category: "printing",
    price: "$2.00 – $5.00",
    blurb: "High-visibility reflective bibs and full-zip safety vests, plain or custom-branded.",
    options: ["Reflective Bib", "Full-Zip Safety Vest"],
    image: "/products/reflective-safety-vests.jpg",
  },
  {
    slug: "branded-conti-suits",
    name: "Conti Suits & Workwear",
    category: "printing",
    price: "$10.00 – $25.00",
    blurb: "Heavy-duty polycotton, acid-resistant and denim conti suits with optional branding.",
    options: ["Budget Conti Suit", "Acid Resistant Polycotton", "Vintage Denim"],
    image: "/products/branded-conti-suits.jpg",
  },
  {
    slug: "reflective-cargo-pants",
    name: "Cargo Reflective Work Pants",
    category: "printing",
    price: "$21.00",
    blurb: "Supervisor cargo workwear trousers with high-visibility reflective tape.",
    image: "/products/reflective-cargo-pants.jpg",
  },
  {
    slug: "safety-boots",
    name: "Steel Toe Safety Boots",
    category: "printing",
    price: "$20.00 – $32.00",
    blurb: "Industrial steel-toe safety boots, safety shoes and Chelsea work boots.",
    options: ["Safety Boot ($20)", "Safety Shoe ($27)", "Chelsea / Combat Boot ($32)"],
    image: "/products/safety-boots.jpg",
  },
  {
    slug: "industrial-gumboots",
    name: "Industrial Gumboots",
    category: "printing",
    blurb: "Heavy-duty waterproof PVC gumboots for construction, farming and industry.",
    image: "/products/industrial-gumboots.jpg",
  },
  // ── Graphic design & branding ────────────────────────────
  {
    slug: "logo-design",
    name: "Logo Design",
    category: "graphic-design-branding",
    price: "$50.00",
    blurb: "A distinctive logo with concepts, revisions and print-ready files.",
    image: "/products/logo-design.jpg",
    badge: "Popular",
  },
  {
    slug: "brand-identity",
    name: "Brand Identity",
    category: "graphic-design-branding",
    blurb: "Logo, colours, type and templates that make your business recognisable.",
    image: "/showcase/branding.jpg",
  },
  {
    slug: "social-media-kits",
    name: "Social Media Kits",
    category: "graphic-design-branding",
    blurb: "Branded post and story templates for your channels.",
    image: "/products/social-media-kits.jpg",
  },
  {
    slug: "marketing-collateral",
    name: "Marketing Collateral",
    category: "graphic-design-branding",
    blurb: "Designed flyers, brochures and presentations ready for print or screen.",
    image: "/products/marketing-collateral.jpg",
  },
  {
    slug: "packaging-design",
    name: "Packaging Design",
    category: "graphic-design-branding",
    blurb: "Boxes, bags and labels designed to stand out on the shelf.",
    image: "/products/packaging-design.jpg",
  },
  {
    slug: "brand-guidelines",
    name: "Brand Guidelines",
    category: "graphic-design-branding",
    price: "$450.00",
    blurb: "A simple guide so everyone uses your brand consistently.",
    image: "/products/brand-guidelines.jpg",
  },
  {
    slug: "qr-code-prints",
    name: "Custom QR Code Prints",
    category: "graphic-design-branding",
    blurb: "Branded QR code cards and counter displays linking directly to your site or WhatsApp.",
    image: "/products/qr-code-prints.jpg",
  },
  // ── Signage & advertising ────────────────────────────────
  {
    slug: "roll-up-banners",
    name: "Roll-up Banners",
    category: "signage-advertising",
    price: "$55.00 – $75.00",
    blurb: "Portable pull-up banners for events, expos and reception areas.",
    options: ["Standard 85 × 200 cm", "Deluxe 85 × 200 cm"],
    image: "/products/roll-up-banners.jpg",
    badge: "Popular",
  },
  {
    slug: "x-frame-banners",
    name: "X-Frame Banners",
    category: "signage-advertising",
    price: "$35.00 – $45.00",
    blurb: "Lightweight collapsible X-frame PVC banner stand for quick indoor promos.",
    options: ["0.6m × 1.6m", "0.8m × 1.8m"],
    image: "/products/x-frame-banners.jpg",
  },
  {
    slug: "telescopic-flags",
    name: "Telescopic Flag Banners",
    category: "signage-advertising",
    price: "$90.00",
    blurb: "Tall outdoor telescopic feather flags with weighted bases for forecourts and events.",
    image: "/products/telescopic-flags.jpg",
  },
  {
    slug: "shark-fin-banners",
    name: "Shark Fin Banners",
    category: "signage-advertising",
    price: "$95.00",
    blurb: "Curved shark fin outdoor display flags printed single or double-sided.",
    image: "/products/shark-fin-banners.jpg",
  },
  {
    slug: "teardrop-flags",
    name: "Tear Drop Flag Banners",
    category: "signage-advertising",
    price: "$80.00",
    blurb: "Wind-resistant teardrop flag banners (80cm × 2m) with pole and base.",
    image: "/products/teardrop-flags.jpg",
  },
  {
    slug: "a-frame-banners",
    name: "A-Frame Pavement Banners",
    category: "signage-advertising",
    price: "$100.00 – $125.00",
    blurb: "Double-sided aluminum A-frame pavement signs for storefronts and events.",
    options: ["Standard A-Frame", "Aluminum Deluxe"],
    image: "/products/a-frame-banners.jpg",
  },
  {
    slug: "arc-flag-banners",
    name: "Arc Flag Banners",
    category: "signage-advertising",
    price: "$100.00",
    blurb: "Sleek curved arc outdoor display flags (2m and 3m) with weighted base.",
    options: ["2m Arc", "3m Arc"],
    image: "/products/arc-flag-banners.jpg",
  },
  {
    slug: "pop-up-banners",
    name: "Pop-Up Banners",
    category: "signage-advertising",
    price: "$99.99 – $115.00",
    blurb: "Horizontal spring pop-up A-frame sideline banners for sports and activations.",
    image: "/products/pop-up-banners.jpg",
  },
  {
    slug: "street-pole-banners",
    name: "Street Pole Banners",
    category: "signage-advertising",
    price: "$50.00",
    blurb: "Double-sided outdoor lamp pole banners printed on weatherproof PVC.",
    image: "/products/street-pole-banners.jpg",
  },
  {
    slug: "cluster-flags",
    name: "Cluster Flag Displays",
    category: "signage-advertising",
    price: "$85.00 – $350.00",
    blurb: "Multi-flag outdoor cluster stand displaying three custom banners from one base.",
    image: "/products/cluster-flags.jpg",
  },
  {
    slug: "corporate-flags",
    name: "Corporate & Country Flags",
    category: "signage-advertising",
    price: "$49.99 – $50.00",
    blurb: "Custom printed company flagpole flags and national flags in durable bunting.",
    options: ["Corporate Flag", "Country Flag"],
    image: "/products/corporate-flags.jpg",
  },
  {
    slug: "branded-gazebos",
    name: "Branded Event Gazebos",
    category: "signage-advertising",
    price: "$950.00",
    blurb: "Heavy-duty 3m × 3m custom-printed outdoor gazebo tent for trade shows and activations.",
    options: ["3m × 3m Canopy", "With Side Walls"],
    image: "/products/branded-gazebos.jpg",
  },
  {
    slug: "vendor-kiosk-gazebo",
    name: "Vendor Kiosk Gazebo (1m × 1m)",
    category: "signage-advertising",
    price: "$225.00",
    blurb: "Compact 1m × 1m branded pop-up sales kiosk with counter and canopy header.",
    image: "/products/vendor-kiosk-gazebo.jpg",
  },
  {
    slug: "branded-gazebo-walls",
    name: "Branded Gazebo Walls",
    category: "signage-advertising",
    price: "$100.00",
    blurb: "Full-colour custom-printed full and half side walls for 3m × 3m event gazebos.",
    image: "/products/branded-gazebo-walls.jpg",
  },
  {
    slug: "branded-table-cloths",
    name: "Branded Table Cloths",
    category: "signage-advertising",
    price: "$84.00",
    blurb: "Full-colour branded promotional display table covers (1.5m × 3m).",
    image: "/products/branded-table-cloths.jpg",
  },
  {
    slug: "shopfront-signage",
    name: "Shopfront Signage",
    category: "signage-advertising",
    blurb: "Fascia boards and shop signs, made and installed.",
    image: "/products/shopfront-signage.jpg",
  },
  {
    slug: "wall-window-graphics",
    name: "Wall & Window Graphics",
    category: "signage-advertising",
    blurb: "Custom interior office murals, frosted vinyl and window branding installed to fit.",
    image: "/products/wall-window-graphics.jpg",
  },
  {
    slug: "vehicle-branding",
    name: "Vehicle Branding",
    category: "signage-advertising",
    price: "From $50.00",
    blurb: "Decals and wraps that turn your vehicles into adverts.",
    options: ["Decals", "Partial wrap", "Full wrap"],
    image: "/products/vehicle-branding.jpg",
  },
  {
    slug: "event-displays",
    name: "Event Displays",
    category: "signage-advertising",
    price: "From $295.00",
    blurb: "Foldable pop-up backdrop walls (2.25m × 3.0m) and media frames for events.",
    image: "/products/event-displays.jpg",
  },
  {
    slug: "billboard-printing",
    name: "Billboard Printing",
    category: "signage-advertising",
    price: "$150.00",
    blurb: "Large-format outdoor billboard skins, printed to spec.",
    image: "/products/billboard-printing.jpg",
  },
  {
    slug: "directional-signs",
    name: "Directional & Safety Signs",
    category: "signage-advertising",
    blurb: "Clear wayfinding and safety signage for offices and sites.",
    image: "/products/directional-signs.jpg",
  },
  // ── Stationery & supplies ────────────────────────────────
  {
    slug: "letterheads",
    name: "Letterheads",
    category: "stationery-supplies",
    price: "$10.00",
    blurb: "Branded letterheads on quality bond paper.",
    options: ["80gsm", "100gsm"],
    image: "/showcase/stationery.jpg",
  },
  {
    slug: "receipt-books",
    name: "Invoice & Receipt Books",
    category: "stationery-supplies",
    blurb: "Numbered, carbonless duplicate or triplicate books.",
    options: ["Duplicate", "Triplicate"],
    image: "/products/receipt-books.jpg",
    badge: "Popular",
  },
  {
    slug: "ncr-business-books",
    name: "Quotation, Delivery & Work Order Books",
    category: "stationery-supplies",
    price: "$5.00 – $10.00",
    blurb: "Numbered NCR carbonless books for quotations, delivery notes, work orders and stock.",
    options: ["Delivery Note Book", "Quotation Book", "Work Order Book", "Service Report Book"],
    image: "/products/ncr-business-books.jpg",
  },
  {
    slug: "school-report-books",
    name: "School Report Books",
    category: "stationery-supplies",
    price: "$2.00",
    blurb: "Custom pre-school, primary and secondary student progress report books.",
    options: ["Pre-School", "Primary", "Secondary"],
    image: "/products/school-report-books.jpg",
  },
  {
    slug: "vehicle-sale-books",
    name: "Vehicle Agreement of Sale Books",
    category: "stationery-supplies",
    price: "$10.00",
    blurb: "Numbered carbonless vehicle agreement of sale books for dealers and agents.",
    image: "/products/vehicle-sale-books.jpg",
  },
  {
    slug: "branded-notebooks",
    name: "Branded Notebooks",
    category: "stationery-supplies",
    price: "$15.00",
    blurb: "Notebooks and diaries with your logo for staff, clients and events.",
    options: ["A5", "A4"],
    image: "/products/branded-notebooks.jpg",
  },
  {
    slug: "executive-diaries",
    name: "2027 Executive Diaries",
    category: "stationery-supplies",
    price: "$8.00 – $22.00",
    blurb: "Custom-branded 2027 A4 and A5 leatherette, PU and stitched corporate diaries.",
    options: ["A5 Velvet / Stitched", "A4 Executive", "Cut Away A5", "Alex Varga A5"],
    image: "/products/executive-diaries.jpg",
  },
  {
    slug: "company-folders",
    name: "Company Folders",
    category: "stationery-supplies",
    price: "$4.00",
    blurb: "Corporate A4 presentation folders with pockets for proposals and documents.",
    image: "/products/company-folders.jpg",
  },
  {
    slug: "envelopes",
    name: "Envelopes",
    category: "stationery-supplies",
    blurb: "Printed envelopes in standard sizes.",
    options: ["DL", "C5", "C4"],
    image: "/products/envelopes.jpg",
  },
  {
    slug: "certificates",
    name: "Certificates",
    category: "stationery-supplies",
    price: "$10.00",
    blurb: "Award and training certificates, designed and printed on premium card.",
    image: "/products/certificates.jpg",
  },
  {
    slug: "certificate-covers",
    name: "Certificate Covers",
    category: "stationery-supplies",
    price: "From $2.50",
    blurb: "Hardcover and foil-stamped presentation folders to protect and frame certificates.",
    options: ["Foil Cover ($2.50)", "Hard Cover ($8.00)"],
    image: "/products/certificate-covers.jpg",
  },
  {
    slug: "perspex-card-holders",
    name: "Perspex Business Card Holders",
    category: "stationery-supplies",
    price: "$5.00",
    blurb: "Clear acrylic Perspex presentation box to store and display business cards.",
    image: "/products/perspex-card-holders.jpg",
  },
  {
    slug: "company-stamps",
    name: "Company & Date Stamps",
    category: "stationery-supplies",
    price: "$30.00",
    blurb: "Heavy-duty self-inking Trodat and die-plate date stamps customised for your office.",
    image: "/products/company-stamps.jpg",
  },
  {
    slug: "id-cards",
    name: "Staff & Guest ID Cards",
    category: "stationery-supplies",
    price: "$3.00",
    blurb: "Durable PVC staff, student and visitor ID cards with optional branded lanyards.",
    image: "/products/id-cards.jpg",
  },
  {
    slug: "staff-name-tags",
    name: "Staff Name Tags & Badges",
    category: "stationery-supplies",
    price: "$3.00",
    blurb: "Magnetic and pin-back staff name badges and prefect badges in full colour.",
    options: ["Magnetic back", "Pin back"],
    image: "/products/staff-name-tags.jpg",
  },
  {
    slug: "branded-pens",
    name: "Branded Pens",
    category: "stationery-supplies",
    price: "$1.50",
    blurb: "Metallic and plastic corporate pens custom-branded with your logo.",
    image: "/products/branded-pens.jpg",
  },
  {
    slug: "branded-mouse-pads",
    name: "Branded Mouse Pads",
    category: "stationery-supplies",
    price: "$4.00",
    blurb: "Custom-printed 220mm × 180mm desk mouse pads for offices and corporate gifts.",
    image: "/products/branded-mouse-pads.jpg",
  },
  {
    slug: "office-printing",
    name: "Office Printing Supplies",
    category: "stationery-supplies",
    blurb: "Everyday office printing and supplies, sorted in one order.",
    image: "/products/office-printing.jpg",
  },
  // ── Web development ──────────────────────────────────────
  {
    slug: "business-websites",
    name: "Business Websites",
    category: "web-development",
    blurb: "A fast, mobile-first website that shows customers who you are.",
    image: "/products/business-websites.jpg",
    badge: "Popular",
  },
  {
    slug: "landing-pages",
    name: "Landing Pages",
    category: "web-development",
    blurb: "A focused single page for a campaign, product or event.",
    image: "/products/landing-pages.jpg",
  },
  {
    slug: "ecommerce-stores",
    name: "E-commerce Stores",
    category: "web-development",
    blurb: "An online store to show products and take orders.",
    image: "/products/ecommerce-stores.jpg",
  },
  {
    slug: "website-redesigns",
    name: "Website Redesigns",
    category: "web-development",
    blurb: "Refresh an outdated site with a modern look and better speed.",
    image: "/products/website-redesigns.jpg",
  },
  {
    slug: "hosting-domains",
    name: "Hosting & Domains",
    category: "web-development",
    blurb: "Domain registration, hosting and business email set-up.",
    image: "/products/hosting-domains.jpg",
  },
  {
    slug: "website-maintenance",
    name: "Maintenance & Support",
    category: "web-development",
    blurb: "Updates, backups and fixes so your site keeps running.",
    image: "/products/website-maintenance.jpg",
  },
];

export const PRODUCT_SLUGS: ReadonlySet<string> = new Set(PRODUCTS.map((p) => p.slug));

export function isCategory(value: unknown): value is CategorySlug {
  return typeof value === "string" && SITE.services.some((s) => s.slug === value);
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function productsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function featuredProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured).slice(0, 2);
}

/** Badged products first, then the rest in catalogue order. */
export function mostRequested(limit = 8): Product[] {
  const badged = PRODUCTS.filter((p) => p.badge);
  const rest = PRODUCTS.filter((p) => !p.badge);
  return [...badged, ...rest].slice(0, limit);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, limit);
}

/** Case-insensitive; every whitespace-separated term must appear somewhere in
    the name, blurb, category or options. Blank query returns the pool. */
export function searchProducts(query: string, pool: Product[] = PRODUCTS): Product[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return pool;
  return pool.filter((p) => {
    const haystack = [p.name, p.blurb, CATEGORY_SHORT[p.category], ...(p.options ?? [])]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}
