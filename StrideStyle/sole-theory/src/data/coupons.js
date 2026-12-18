const coupons = [
  {
    code: "WELCOME200",
    type: "flat",
    value: 200,
    minOrder: 1999,
    maxDiscount: 200,
    expiry: "31 Dec 2026",
  },
  {
    code: "SOLE15",
    type: "percent",
    value: 15,
    minOrder: 2999,
    maxDiscount: 300,
    expiry: "31 Dec 2026",
  },
  {
    code: "SAVE500",
    type: "flat",
    value: 500,
    minOrder: 4999,
    maxDiscount: 500,
    expiry: "31 Dec 2026",
  },
  {
    code: "RUN10",
    type: "percent",
    value: 10,
    minOrder: 1999,
    maxDiscount: 400,
    expiry: "31 Dec 2026",
  },
  {
    code: "MEGA20",
    type: "percent",
    value: 20,
    minOrder: 7999,
    maxDiscount: 800,
    expiry: "31 Dec 2026",
  },
];

export default coupons;