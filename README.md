# 🛍️ Smart Store — Mini E-Commerce Platform

A modern, responsive e-commerce web application built with **Vanilla JavaScript**, **HTML5**, and **CSS3**. This project demonstrates real-world skills in API integration, state management, and UI/UX design — without relying on any frameworks or libraries.

![Smart Store Preview](https://fakestoreapi.com/icons/logo.png)

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| **API Integration** | Fetches real product data (images, prices, ratings, descriptions) from [FakeStore API](https://fakestoreapi.com/) |
| **Shopping Cart** | Add/remove products, quantity tracking, real-time total calculation |
| **Checkout Flow** | Complete payment form with simulated processing |
| **Product Details** | Click any product to view full description, ratings, and reviews count |
| **Live Search** | Instant search filtering by product name |
| **Category Filters** | Filter products by category (Electronics, Jewelry, Men's, Women's) |
| **Persistent Cart** | Cart data saved in `localStorage` — survives page refresh |
| **Responsive Design** | Fully responsive layout for mobile, tablet, and desktop |
| **Keyboard Support** | Press `ESC` to close any modal |

## 🛠️ Technologies Used

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, Animations
- **JavaScript (ES6+)** — Async/Await, Fetch API, DOM manipulation, LocalStorage
- **Font Awesome 6** — UI icons
- **Google Fonts (Cairo)** — Arabic-friendly typography

## 🚀 Live Demo

👉 **[View Live Demo](https://mohmmadhamad2003.github.io/smart-store/)**

## 📂 Project Structure

```
pro_API/
├── index.html    # Main HTML structure
├── style.css     # Complete styling and responsive design
├── script.js     # Application logic, API calls, state management
└── README.md     # Project documentation
```

## 🔧 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/mohmmadhamad2003/smart-store.git
   ```
2. Open `index.html` in your browser
3. Click **"جلب المنتجات"** to load products from the API
4. Start shopping! 🛒

## 📡 API Reference

This project uses the free [FakeStore API](https://fakestoreapi.com/):

```
GET https://fakestoreapi.com/products
```

Returns an array of products with: `id`, `title`, `price`, `description`, `category`, `image`, `rating`.

## 🎯 Skills Demonstrated

- ✅ RESTful API consumption with `fetch()` and `async/await`
- ✅ Client-side state management (cart array + localStorage)
- ✅ Dynamic DOM manipulation and rendering
- ✅ Event-driven architecture
- ✅ Error handling for API failures
- ✅ Responsive CSS Grid and Flexbox layouts
- ✅ Modern UI/UX with animations and transitions
- ✅ Clean, modular, and well-commented code

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by **mohmmadhamad2003**
