const products = [
          { id: 1, name: "Smartphone", category: "electronics", price: 299, rating: 4.5, img: "https://m.media-amazon.com/images/I/61135j8fPJL._AC_UY327_FMwebp_QL65_.jpg" },
          { id: 2, name: "Laptop", category: "electronics", price: 899, rating: 4.8, img: "https://m.media-amazon.com/images/I/71jG+e7roXL._UF1000,1000_QL80_.jpg" },
          { id: 3, name: "T-shirt", category: "clothing", price: 25, rating: 4.2, img: "https://m.media-amazon.com/images/I/51u87ZBY4qL._AC_UL480_FMwebp_QL65_.jpg" },
          { id: 4, name: "Jeans", category: "clothing", price: 60, rating: 4.0, img: "https://m.media-amazon.com/images/I/71OBVZ-69WL._AC_UL480_FMwebp_QL65_.jpg" },
          { id: 5, name: "Novel Book", category: "books", price: 15, rating: 3.8, img: "https://m.media-amazon.com/images/I/71yW1vXD2xL._AC_UY327_FMwebp_QL65_.jpg" },
          { id: 6, name: "Science Book", category: "books", price: 45, rating: 4.7, img: "https://m.media-amazon.com/images/I/71uYnxMobsL._AC_UY327_FMwebp_QL65_.jpg" },


          { id: 7, name: "Headphones", category: "electronics", price: 120, rating: 4.3, img: "https://m.media-amazon.com/images/I/61zv6MBt5TL._AC_UL480_FMwebp_QL65_.jpg" },
          { id: 8, name: "Sneakers", category: "clothing", price: 80, rating: 4.6, img: "https://m.media-amazon.com/images/I/717joYEWkwL._AC_UL480_FMwebp_QL65_.jpg" },
          { id: 9, name: "Cookbook", category: "books", price: 30, rating: 4.1, img: "https://m.media-amazon.com/images/I/911pI+iDkCL._AC_UY327_FMwebp_QL65_.jpg" },
          { id: 10, name: "Smartwatch", category: "electronics", price: 199, rating: 4.4, img: "https://m.media-amazon.com/images/I/81RSrpHOiaL._AC_UY327_FMwebp_QL65_.jpg" }

        ];

        const grid = document.getElementById("productGrid");
        const categoryFilter = document.getElementById("categoryFilter");
        const priceFilter = document.getElementById("priceFilter");
        const sortOptions = document.getElementById("sortOptions");
        const searchInput = document.getElementById("searchInput");

        function renderProducts(items) {
          grid.innerHTML = "";
          items.forEach((p, i) => {
            grid.innerHTML += `
              <div class="product" style="animation-delay:${i * 0.1}s">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <p class="rating">⭐ ${p.rating}</p>
              </div>
            `;
          });
        }

        function filterAndSort() {
          let filtered = products;

          // Category filter
          const category = categoryFilter.value;
          if (category !== "all") {
            filtered = filtered.filter(p => p.category === category);
          }

          // Price filter
          const price = priceFilter.value;
          if (price === "low") filtered = filtered.filter(p => p.price < 50);
          if (price === "mid") filtered = filtered.filter(p => p.price >= 50 && p.price <= 100);
          if (price === "high") filtered = filtered.filter(p => p.price > 100);

          // Search filter
          const searchText = searchInput.value.toLowerCase();
          if (searchText) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchText));
          }

          // Sorting
          const sort = sortOptions.value;
          if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
          if (sort === "priceLowHigh") filtered.sort((a, b) => a.price - b.price);
          if (sort === "priceHighLow") filtered.sort((a, b) => b.price - a.price);

          renderProducts(filtered);
        }

        categoryFilter.addEventListener("change", filterAndSort);
        priceFilter.addEventListener("change", filterAndSort);
        sortOptions.addEventListener("change", filterAndSort);
        searchInput.addEventListener("input", filterAndSort);

        // Initial load
        renderProducts(products);