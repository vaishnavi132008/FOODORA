/* ===== ALEXA KNOWLEDGE BASE =====
   Edit the answers below to match your real restaurants, offers, etc.
   Each entry: keywords (what the user may type) -> answer (what Alexa says)
   Optional: link = page Alexa offers to open (hash route in your site). */
window.ALEXA_KB = {
  siteName: "FOODORA",
  tagline: "Every Bite Tells a Story!",
  about: "FOODORA is a multi-restaurant food ordering website (demo prototype - no real payments). Cities: Chennai, Bengaluru, Mumbai, Delhi. Pages: Home, Explore, Restaurants, Offers, Fun Zone, About Us, Contact, Admin, Cart, Login/Sign Up. A dark/light theme toggle is in the top bar.",
  entries: [
    { keywords: ["hi","hello","hey","hai","good morning","good evening"],
      answer: "Hi! I'm Alexa 🍕 your FOODORA assistant. Ask me about restaurants, offers, ordering, cities, cart, login or contact." },
    { keywords: ["what is foodora","about foodora","about","who are you","website","tagline"],
      answer: "FOODORA – Every Bite Tells a Story! It's a multi-restaurant food ordering website where you can explore dishes, browse restaurants, grab offers and order food.", link: "#/about" },
    { keywords: ["order","how to order","place order","buy","checkout"],
      answer: "To order: 1) Pick your city, 2) Browse Explore or Restaurants, 3) Add dishes to your cart 🛒, 4) Open the Cart and place your order. Note: this is a demo prototype, so no real payment happens.", link: "#/cart" },
    { keywords: ["cart","basket","my cart","remove item","add to cart"],
      answer: "Your cart 🛒 is at the top right with the item count. Open it to view, change or remove items before placing the order.", link: "#/cart" },
    { keywords: ["restaurant","restaurants","hotel","outlets","partner"],
      answer: "Open the Restaurants page to see all partner restaurants and their menus.", link: "#/restaurants" },
    { keywords: ["explore","menu","dishes","food","cuisine","pizza","biryani","burger","dessert","search"],
      answer: "Use the Explore page to discover dishes and cuisines and add your favourites to the cart.", link: "#/explore" },
    { keywords: ["offer","offers","discount","coupon","deal","promo","cashback"],
      answer: "All current deals and coupons are listed on the Offers page.", link: "#/offers" },
    { keywords: ["fun","game","games","fun zone","play","quiz"],
      answer: "The Fun Zone has games and activities while you wait for your food 🎮.", link: "#/fun" },
    { keywords: ["login","log in","sign in","signup","sign up","register","account","profile","password"],
      answer: "Use Login or Sign Up at the top right to create or access your account.", link: "#/account" },
    { keywords: ["contact","support","help","phone","email","complaint","feedback","customer care"],
      answer: "You can reach the team from the Contact page.", link: "#/contact" },
    { keywords: ["city","cities","location","chennai","bengaluru","bangalore","mumbai","delhi","deliver","delivery area"],
      answer: "FOODORA currently shows 4 cities: Chennai, Bengaluru, Mumbai and Delhi. Choose yours from the city options near the top." },
    { keywords: ["payment","pay","upi","card","cash","money","refund"],
      answer: "FOODORA is a demo prototype – no real payments are taken, so nothing is charged." },
    { keywords: ["dark","light","theme","mode","night"],
      answer: "Tap the 🌓 button in the top bar to switch between dark and light theme." },
    { keywords: ["admin","dashboard","manage"],
      answer: "The Admin page is for managing the site's content (restaurants, orders, etc.).", link: "#/admin" },
    { keywords: ["thanks","thank you","thx","bye","ok"],
      answer: "You're welcome! Enjoy your meal 😋 Ask me anytime." }
  ],
  suggestions: ["How do I order?", "Show offers", "Which cities?", "How to contact?"],
  fallback: "Sorry, I didn't get that 🙈 I can help with ordering, restaurants, offers, cities, cart, login and contact. Try one of the suggestions below!"
};
