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
  if (document.body.dataset.page !== "Detail") {
    setCanonical(location.href.split("?")[0]);
  }
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "Organization",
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
    "name": SITE_NAME,
    "url": SEO_BASE,
    "potentialAction": {
      "@type": "SearchAction",
      "target": SEO_BASE + "products.html?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  });
}

/* Product detail — call from renderDetail */
function productSEO(p) {
  const url = SEO_BASE + "product.html?id=" + p.id;
  document.title = p.name + " | PolySun Bonded Thread";
  setMeta("name", "description", p.desc);
  setCanonical(url);
  setMeta("property", "og:title", p.name + " | PolySun Bonded Thread");
  setMeta("property", "og:description", p.desc);
  setMeta("property", "og:type", "product");
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", SEO_BASE + "images/" + p.img + ".jpg");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", p.name);
  setMeta("name", "twitter:description", p.desc);
  addJSONLD({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": p.name,
    "description": p.desc,
    "image": SEO_BASE + "images/" + p.img + ".jpg",
    "sku": p.id,
    "category": p.category,
    "brand": { "@type": "Brand", "name": "PolySun" },
    "manufacturer": { "@type": "Organization", "name": "JIANGYIN POLYSUN CO., LTD" },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "USD",
      "seller": { "@type": "Organization", "name": "JIANGYIN POLYSUN CO., LTD" }
    }
  });
}

document.addEventListener("DOMContentLoaded", baseSEO);
