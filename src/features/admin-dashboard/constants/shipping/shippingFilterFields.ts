import type {
  ShippingFilterField,
  ShippingTab,
} from "../../types/shipping/shippingListFilters.types";

export const zoneFields: ShippingFilterField[] = [
  {
    key: "state",
    label: "Configured state",
    hint: "Enter the exact state name or ALL.",
  },
  { key: "pin", label: "Pincode or prefix", maxLength: 6 },
  {
    key: "coverage",
    label: "Coverage rules",
    options: [
      ["STATE", "States only"],
      ["PIN", "Pincode prefixes only"],
      ["BOTH", "States and pincode prefixes"],
      ["UNCONFIGURED", "No coverage configured"],
    ],
  },
];

export const rateFields: ShippingFilterField[] = [
  {
    key: "scope",
    label: "Rate scope",
    options: [
      ["platform", "Platform default"],
      ["vendor", "Vendor-specific"],
    ],
  },
  { key: "weight", label: "Parcel weight (g)", type: "number" },
  { key: "maxDays", label: "Maximum delivery days", type: "number" },
  {
    key: "minPrice",
    label: "Minimum rate (INR)",
    type: "number",
    step: "0.01",
  },
  {
    key: "maxPrice",
    label: "Maximum rate (INR)",
    type: "number",
    step: "0.01",
  },
  {
    key: "freeShipping",
    label: "Free shipping rule",
    options: [
      ["configured", "Threshold configured"],
      ["unconfigured", "No threshold"],
    ],
  },
  {
    key: "band",
    label: "Weight band status",
    options: [
      ["valid", "Valid"],
      ["invalid", "Needs repair"],
    ],
  },
];

const shipmentFields: ShippingFilterField[] = [
  {
    key: "carrier",
    label: "Carrier",
    hint: "Enter the carrier name as shown in the table.",
  },
  { key: "minAttempts", label: "Minimum failed attempts", type: "number" },
];

export const redeliveryFields: ShippingFilterField[] = [
  {
    key: "status",
    label: "Shipment status",
    options: [
      ["FAILED", "Failed"],
      ["IN_TRANSIT", "In transit"],
    ],
  },
  ...shipmentFields,
  {
    key: "window",
    label: "Delivery window",
    options: [
      ["MORNING", "Morning"],
      ["AFTERNOON", "Afternoon"],
      ["EVENING", "Evening"],
    ],
  },
];

export const rtoFields: ShippingFilterField[] = [
  {
    key: "status",
    label: "RTO status",
    options: [
      ["RTO_INITIATED", "RTO initiated"],
      ["RTO_DELIVERED", "RTO delivered"],
    ],
  },
  ...shipmentFields,
  {
    key: "cod",
    label: "Payment type",
    options: [
      ["COD", "Cash on delivery"],
      ["PREPAID", "Prepaid"],
    ],
  },
];

const queueSort: ShippingFilterField = {
  key: "sort",
  label: "Sort by",
  options: [
    ["newest", "Newest first"],
    ["oldest", "Oldest first"],
    ["attempts", "Most failed attempts"],
  ],
};

export const shippingTabFields: Record<ShippingTab, ShippingFilterField[]> = {
  zones: [
    ...zoneFields,
    {
      key: "sort",
      label: "Sort by",
      options: [
        ["name", "Zone name A–Z"],
        ["nameDesc", "Zone name Z–A"],
        ["newest", "Newest first"],
      ],
    },
  ],
  rates: [
    {
      key: "method",
      label: "Delivery method",
      options: [
        ["STANDARD", "Standard"],
        ["EXPRESS", "Express"],
      ],
    },
    ...rateFields,
    {
      key: "sort",
      label: "Sort by",
      options: [
        ["newest", "Newest first"],
        ["price", "Lowest rate"],
        ["priceDesc", "Highest rate"],
        ["days", "Shortest delivery time"],
        ["weight", "Lowest minimum weight"],
      ],
    },
  ],
  redelivery: [...redeliveryFields, queueSort],
  rto: [...rtoFields, queueSort],
};

export const shippingSearchPlaceholders: Record<ShippingTab, string> = {
  zones: "Search zone, state or PIN...",
  rates: "Search zone, vendor, method or rate...",
  redelivery: "Search tracking, order, vendor or customer...",
  rto: "Search tracking, order, vendor or reason...",
};
