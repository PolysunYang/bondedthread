/* PolySun Bonded Thread — canonical, Open Graph, Twitter Card, JSON-LD */
const SEO_BASE = "https://polysunyang.github.io/bondedthread/";
const SEO_IMG = SEO_BASE + "images/240.jpg";
const SITE_NAME = "PolySun Bonded Thread";

function setMeta(attr, key, val) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", val);
}

function setCanonical(url) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.href = url;
}

function addJSONLD(obj) {
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(obj);
  document.head.appendChild(s);
}

/* Organization + WebSite — every page */
function baseSEO() {
  // 详情页的 canonical 由 productSEO 覆盖；这里处理其余页面
  if (document.body.dataset.page !== "Detail") {
    setCanonical(location.href.split("?")[0]);
  }
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SEO_BASE + "#organization",
    "name": "JIANGYIN POLYSUN CO., LTD",
    "alternateName": "PolySun Bonded Thread",
    "url": SEO_BASE,
    "logo": SEO_BASE + "images/logo.jpg",
    "email": "yang@polysunthread.com",
    "telephone": "+86-13812593955",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jiangyin Wanda Plaza, No.317 West Renmin Rd",
      "addressLocality": "Jiangyin",
      "addressRegion": "Jiangsu",
      "postalCode": "214400",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "yang@polysunthread.com",
      "telephone": "+86-13812593955",
      "contactType": "sales",
      "availableLanguage": ["English", "Chinese"]
    }
  });
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SEO_BASE + "#website",
    "name": SITE_NAME,
    "url": SEO_BASE,
    "potentialAction": {
      "@type": "SearchAction",
      "target": SEO_BASE + "products.html?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  });
}

/* Product detail — call from renderDetail
   Quote-only B2B pages have no public price or verified reviews. Google's
   Product rich-result rules require offers.price (or review / aggregateRating),
   so we avoid Product/Offer markup and use valid WebPage + BreadcrumbList + Thing
   instead. Restore Product + Offer with a real price only if pricing is published. */
function productSEO(p) {
  const url = SEO_BASE + "product.html?id=" + p.id;
  const img = SEO_BASE + "images/" + p.img + ".jpg";
  document.title = p.name + " | " + SITE_NAME;
  setMeta("name", "description", p.desc);
  setCanonical(url);
  setMeta("property", "og:title", p.name + " | " + SITE_NAME);
  setMeta("property", "og:description", p.desc);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", img);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", p.name);
  setMeta("name", "twitter:description", p.desc);
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SEO_BASE },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": SEO_BASE + "products.html" },
      { "@type": "ListItem", "position": 3, "name": p.name, "item": url }
    ]
  });
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#webpage",
    "url": url,
    "name": p.name,
    "description": p.desc,
    "image": img,
    "isPartOf": { "@id": SEO_BASE + "#website" },
    "about": {
      "@type": "Thing",
      "name": p.name,
      "description": p.desc,
      "image": img,
      "identifier": p.id,
      "category": p.category,
      "additionalProperty": Object.entries(p.table || {}).map(([k, v]) => ({
        "@type": "PropertyValue", "name": k, "value": String(v)
      }))
    }
  });
}

document.addEventListener("DOMContentLoaded", baseSEO);
