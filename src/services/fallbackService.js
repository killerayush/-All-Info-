export function getFallback(input) {
  if (input.occasion === "gym") {
    return {
      outfits: [
        {
          name: "Gym Starter Fit",
          items: [
            {
              type: "Dry Fit T-Shirt",
              price: "₹399",
              links: {
                amazon: "#",
                myntra: "#",
                ajio: "#",
                flipkart: "#",
                meesho: "#",
                tatacliq: "#",
                hm: "#",
                zara: "#",
              },
            },
          ],
          totalPrice: "₹1000",
          tip: "Breathable fabrics work best",
        },
      ],
    };
  }

  if (input.style === "streetwear") {
    return {
      outfits: [
        {
          name: "Street Layer Fit",
          items: [],
          totalPrice: "₹1800",
          tip: "Use one standout piece and one neutral.",
        },
      ],
    };
  }

  return {
    outfits: [
      {
        name: "Classic Casual Fit",
        items: [],
        totalPrice: "₹1500",
        tip: "Keep it simple and clean",
      },
    ],
  };
}
