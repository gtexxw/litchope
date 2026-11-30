(() => {
  const products = Array.isArray(window.LITCH_PRODUCTS) ? window.LITCH_PRODUCTS : [];
  const categories = [
    { key: "natal", grid: document.querySelector("#natal-grid"), count: document.querySelector("#natal-count") },
    { key: "diversos", grid: document.querySelector("#diversos-grid"), count: document.querySelector("#diversos-count") }
  ];

  document.querySelector("#year").textContent = new Date().getFullYear();

  const sectionLinks = [...document.querySelectorAll("[data-section-link]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visibleSection) return;
      sectionLinks.forEach((link) => {
        if (link.dataset.sectionLink === visibleSection.target.id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.15, 0.35] });
    document.querySelectorAll(".category-section").forEach((section) => sectionObserver.observe(section));
  }

  const makeProductCard = (product, index) => {
    const article = document.createElement("article");
    article.className = "product-card";

    const imageFrame = document.createElement("div");
    imageFrame.className = "product-image";
    if (product.image) {
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.imageAlt || product.name;
      image.loading = "lazy";
      image.decoding = "async";
      imageFrame.append(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "image-placeholder";
      placeholder.textContent = "imagem em breve";
      imageFrame.append(placeholder);
    }

    const details = document.createElement("div");
    details.className = "product-details";
    const titleRow = document.createElement("div");
    titleRow.className = "product-title-row";
    const title = document.createElement("h3");
    title.textContent = product.name;
    titleRow.append(title);
    if (product.price) {
      const price = document.createElement("span");
      price.className = "product-price";
      price.textContent = product.price;
      titleRow.append(price);
    }
    details.append(titleRow);

    const link = document.createElement("a");
    link.className = "product-link";
    link.href = product.url;
    link.target = "_blank";
    link.rel = "sponsored noopener noreferrer";
    const store = product.store || (product.url.includes("meli.la") ? "mercado-livre" : "shopee");
    const storeName = store === "mercado-livre" ? "Mercado Livre" : "Shopee";
    link.setAttribute("aria-label", `Comprar ${product.name} na ${storeName} (abre em nova aba)`);
    const logo = document.createElement("img");
    logo.src = store === "mercado-livre" ? "./images/mercado-livre.png" : "./images/shopee.png";
    logo.alt = storeName;
    link.append(logo);
    details.append(link);

    if (product.productUrl) {
      const sourceLink = document.createElement("a");
      sourceLink.className = "source-link";
      sourceLink.href = product.productUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "sponsored noopener noreferrer";
      sourceLink.textContent = "Acessar página do produto ↗";
      details.append(sourceLink);
    }

    const number = document.createElement("span");
    number.className = "product-number";
    number.textContent = String(index + 1).padStart(2, "0");
    details.append(number);
    article.append(imageFrame, details);
    return article;
  };

  categories.forEach(({ key, grid, count }) => {
    const items = products.filter((product) => product?.category === key && product?.name?.trim() && product?.url?.trim());
    count.textContent = `${String(items.length).padStart(2, "0")} ${items.length === 1 ? "produto" : "produtos"}`;
    items.forEach((product, index) => grid.append(makeProductCard(product, index)));
  });
})();
