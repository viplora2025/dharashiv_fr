// ===================================================================
// ======================= 📦 FULL DATA MODELS ========================
// ===================================================================

// ⭐ Customer Model
export interface Customer {
  custId: string;
  name: string;
  email: string;
  phone: string;
  createdBy: string;
  createdAt: string;
  comments: string;
  vip?: boolean;
  tags?: string[];

  address: {
    country: string;
    state: string;
    city: string;
    village: string;
    district: string;
    po: string;
    houseNumber: string;
    landmark?: string;
  };
}

// ⭐ Catering Item Variant
export interface CateringItem {
  foodName: string;
  quantity: number;
  amount: number;
  confirmation: "Available" | "Not Available" | "Need Approval" | "Out of Stock";
  type?: "Veg" | "Non-Veg" | "Jain" | "Kids Special" | "Beverage" | "Dessert";
  spiceLevel?: "Mild" | "Medium" | "Spicy";
  inchargeComments: string;
}

// ⭐ Enquiry Model
export interface Enquiry {
  id: string;
  customerId: string;
  event: string;
  eventType?: "Wedding" | "Corporate" | "Birthday" | "Festival" | "Casual";
  date: string;
  createdBy: string;
  createdAt: string;
  venue: string;
  timing: "Morning" | "Afternoon" | "Evening" | "Full Day";
  cateringDetails: CateringItem[];

  status?: "Pending" | "Approved" | "Rejected" | "Completed";
  estimatedAmount: number;
  proposedAmount: number;
  paid: boolean;
  advancePaid?: number;
  paymentMode?: "Cash" | "UPI" | "Bank Transfer";
  notes?: string;
}

// ⭐ Inventory Model
export interface InventoryItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  minRequired?: number;
  unit: string;
  costPerUnit: number;
  lastUpdated: string;
  status?: "In Stock" | "Low Stock" | "Out of Stock";
}

// ⭐ Feedback Model
export interface Feedback {
  id: string;
  customerId: string;
  customerName: string;
  eventId: string;
  eventName: string;
  date: string;

  ratings: {
    cleanliness: number;
    staffBehavior: number;
    foodQuality: number;
    decoration: number;
    valueForMoney: number;
    overall: number;
  };

  comments: string;
  sentiment?: "Positive" | "Neutral" | "Negative";
}


// ===================================================================
// ======================= MOCK DATA (EXPANDED) =======================
// ===================================================================


// ================= Customers =================
export const MOCK_CUSTOMERS: Customer[] = [
  {
    custId: "CUST001",
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    createdBy: "John Manager",
    vip: true,
    tags: ["Premium", "Repeat Client"],
    createdAt: "2024-01-15",
    comments: "Preferred customer, quick payments",
    address: {
      country: "India",
      state: "Maharashtra",
      city: "Mumbai",
      village: "Andheri West",
      district: "Mumbai Suburban",
      po: "400058",
      houseNumber: "A-301",
      landmark: "Near Metro Station"
    }
  },
  {
    custId: "CUST002",
    name: "Priya Patel",
    email: "priya.patel@email.com",
    phone: "+91 99887 76655",
    createdBy: "Sarah Manager",
    tags: ["Budget"],
    createdAt: "2024-02-20",
    comments: "Preferred budget client",
    address: {
      country: "India",
      state: "Gujarat",
      city: "Ahmedabad",
      village: "Satellite",
      district: "Ahmedabad",
      po: "380015",
      houseNumber: "Surya Heights 23",
    }
  },
  {
    custId: "CUST003",
    name: "Amit Kumar",
    email: "amit.kumar@email.com",
    phone: "+91 97654 32109",
    createdBy: "John Manager",
    vip: false,
    tags: ["Corporate"],
    createdAt: "2024-03-10",
    comments: "Corporate recurring client",
    address: {
      country: "India",
      state: "Karnataka",
      city: "Bangalore",
      village: "Whitefield",
      district: "Bangalore Urban",
      po: "560066",
      houseNumber: "Tech Park Road 45",
    }
  },
];


// ================= Enquiries =================
export const MOCK_ENQUIRIES: Enquiry[] = [
  {
    id: "ENQ001",
    customerId: "CUST001",
    event: "Wedding Reception",
    eventType: "Wedding",
    date: "2024-12-15",
    createdBy: "John Manager",
    createdAt: "2024-10-01",
    venue: "Grand Palace Hotel, Mumbai",
    timing: "Evening",
    status: "Approved",
    cateringDetails: [
      { foodName: "Paneer Butter Masala", quantity: 50, amount: 15000, confirmation: "Available", type:"Veg", spiceLevel:"Medium", inchargeComments: "Fresh paneer available" },
      { foodName: "Veg Biryani", quantity: 50, amount: 12500, confirmation: "Available", type:"Veg", spiceLevel:"Mild", inchargeComments: "Basmati in stock" },
      { foodName: "Chicken Tikka", quantity: 40, amount: 18000, confirmation: "Need Approval", type:"Non-Veg", spiceLevel:"Spicy", inchargeComments: "Fresh pieces required" },
      { foodName: "Gulab Jamun", quantity: 100, amount: 5000, confirmation: "Available", type:"Dessert" , inchargeComments: "Sweet batch fresh" },
    ],
    estimatedAmount: 48000,
    proposedAmount: 45000,
    paid: false,
    advancePaid: 10000,
    paymentMode: "UPI",
    notes:"Decoration approval needed"
  },

  {
    id: "ENQ002",
    customerId: "CUST002",
    event: "Birthday Party",
    eventType: "Birthday",
    date: "2024-11-20",
    createdBy: "Sarah Manager",
    createdAt: "2024-10-15",
    venue: "Celebration Banquet",
    timing: "Afternoon",
    status:"Completed",
    cateringDetails: [
      { foodName: "Chocolate Cake", quantity: 2, amount: 4000, confirmation: "Available", type:"Dessert", inchargeComments: "Custom design possible" },
      { foodName: "Pasta Alfredo", quantity: 30, amount: 9000, confirmation: "Available", type:"Veg", inchargeComments: "Italian ready" },
      { foodName: "Garlic Bread", quantity: 30, amount: 3000, confirmation: "Available" , type:"Veg", inchargeComments: "Fresh bread stock"},
    ],
    estimatedAmount: 18000,
    proposedAmount: 16000,
    paid: true,
    advancePaid: 16000,
    paymentMode:"Cash"
  }
];


// ================= Inventory =================
export const MOCK_INVENTORY: InventoryItem[] = [
  { id:"INV001", itemName:"Rice", category:"Grains", quantity:150, minRequired:50, unit:"kg", costPerUnit:120, lastUpdated:"2024-10-01", status:"In Stock" },
  { id:"INV002", itemName:"Oil", category:"Oil", quantity:30, minRequired:40, unit:"liters", costPerUnit:180, lastUpdated:"2024-10-02", status:"Low Stock" },
  { id:"INV003", itemName:"Paneer", category:"Dairy", quantity:0, minRequired:20, unit:"kg", costPerUnit:350, lastUpdated:"2024-10-02", status:"Out of Stock" },
  { id:"INV004", itemName:"Sugar", category:"Sweeteners", quantity:100, unit:"kg", costPerUnit:45, lastUpdated:"2024-10-01" },
];


// ================= Feedback =================
export const MOCK_FEEDBACK: Feedback[] = [
  {
    id:"FB001", customerId:"CUST001", customerName:"Rahul Sharma",
    eventId:"ENQ001", eventName:"Wedding Reception", date:"2024-09-15",
    ratings:{cleanliness:9,staffBehavior:10,foodQuality:9,decoration:8,valueForMoney:9,overall:9},
    comments:"Amazing service!", sentiment:"Positive"
  },
  {
    id:"FB002", customerId:"CUST002", customerName:"Priya Patel",
    eventId:"ENQ002", eventName:"Birthday Party", date:"2024-09-20",
    ratings:{cleanliness:8,staffBehavior:9,foodQuality:8,decoration:9,valueForMoney:8,overall:8},
    comments:"Good but can improve dessert.", sentiment:"Neutral"
  }
];


// ===================================================================
// ========================= EXTRA HELPERS ============================
// ===================================================================

export const getCustomerById = (id:string)=>MOCK_CUSTOMERS.find(c=>c.custId===id);
export const getEnquiryById = (id:string)=>MOCK_ENQUIRIES.find(e=>e.id===id);
export const getTodaysEvents = ()=>MOCK_ENQUIRIES.filter(e=>e.date===new Date().toISOString().split("T")[0]);

export const getLowInventory = ()=>MOCK_INVENTORY.filter(i=>i.quantity<(i.minRequired ?? 25));
export const getOutstandingPayments = ()=>MOCK_ENQUIRIES.filter(e=>!e.paid);
export const getVIPCustomers = ()=>MOCK_CUSTOMERS.filter(c=>c.vip);
