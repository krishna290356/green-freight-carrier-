// State Transport Routes Data
export const stateRoutes = {
  // North India
  delhi: {
    stateName: "Delhi",
    stateCode: "delhi",
    distance: "2,150 KM",
    transitDays: "5-7 Days",
    route: "NH44",
    cities: ["New Delhi", "Gurgaon", "Noida", "Ghaziabad", "Faridabad", "Greater Noida", "Dwarka", "Rohini"],
    pricing: { bhk1: "₹15,000 - ₹22,000", bhk2: "₹25,000 - ₹40,000", bike: "₹4,000 - ₹6,000", car: "₹15,000 - ₹22,000" },
    faqs: [
      { question: "What is the cost of transport from Bangalore to Delhi?", answer: "Transport charges from Bangalore to Delhi vary by shipment type. Household goods: ₹15,000-₹40,000 (1-3BHK), Bike transport: ₹4,000-₹6,000, Car transport: ₹15,000-₹22,000." },
      { question: "How many days for Bangalore to Delhi delivery?", answer: "Transit time is typically 5-7 days for standard delivery. Express options available in 4-5 days." },
      { question: "Do you provide door-to-door delivery in Delhi NCR?", answer: "Yes, we provide complete door-to-door delivery covering all Delhi NCR areas." },
      { question: "Is insurance available?", answer: "Yes, transit insurance is available for all shipments with full coverage." },
      { question: "What items can be transported?", answer: "We transport household goods, vehicles, commercial cargo, and all types of goods." }
    ]
  },
  mumbai: {
    stateName: "Mumbai",
    stateCode: "mumbai",
    distance: "980 KM",
    transitDays: "3-5 Days",
    route: "NH48",
    cities: ["Mumbai", "Navi Mumbai", "Thane", "Pune", "Nashik", "Nagpur", "Aurangabad", "Kolhapur"],
    pricing: { bhk1: "₹10,000 - ₹15,000", bhk2: "₹18,000 - ₹30,000", bike: "₹3,000 - ₹5,000", car: "₹12,000 - ₹18,000" },
    faqs: [
      { question: "What is the cost of transport from Bangalore to Mumbai?", answer: "Transport charges vary by shipment. Household goods: ₹10,000-₹30,000, Bike: ₹3,000-₹5,000, Car: ₹12,000-₹18,000." },
      { question: "How many days for Bangalore to Mumbai delivery?", answer: "Transit time is 3-5 days. Express delivery available in 2-3 days." },
      { question: "Do you cover all Mumbai areas?", answer: "Yes, we cover Mumbai, Navi Mumbai, Thane, and all Maharashtra cities." },
      { question: "Is insurance included?", answer: "Insurance is available for all shipments at nominal charges." },
      { question: "What truck sizes are available?", answer: "All sizes from mini trucks to 32ft containers available." }
    ]
  },
  chennai: {
    stateName: "Chennai",
    stateCode: "chennai",
    distance: "350 KM",
    transitDays: "1-2 Days",
    route: "NH48",
    cities: ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Vellore", "Tiruppur", "Erode"],
    pricing: { bhk1: "₹5,000 - ₹8,000", bhk2: "₹10,000 - ₹18,000", bike: "₹2,000 - ₹3,500", car: "₹5,000 - ₹8,000" },
    faqs: [
      { question: "What is the cost of transport from Bangalore to Chennai?", answer: "Household goods: ₹5,000-₹18,000, Bike: ₹2,000-₹3,500, Car: ₹5,000-₹8,000." },
      { question: "How many days for delivery?", answer: "Transit time is 1-2 days. Same-day express available." },
      { question: "Do you cover all Tamil Nadu?", answer: "Yes, we cover Chennai and all Tamil Nadu cities." },
      { question: "Is door-to-door service available?", answer: "Yes, complete door-to-door pickup and delivery." },
      { question: "Can you transport office furniture?", answer: "Yes, we handle office relocations and furniture transport." }
    ]
  },
  hyderabad: {
    stateName: "Hyderabad",
    stateCode: "hyderabad",
    distance: "570 KM",
    transitDays: "2-3 Days",
    route: "NH44",
    cities: ["Hyderabad", "Secunderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Ramagundam", "Mahbubnagar"],
    pricing: { bhk1: "₹6,000 - ₹10,000", bhk2: "₹12,000 - ₹22,000", bike: "₹2,500 - ₹4,000", car: "₹6,000 - ₹9,000" },
    faqs: [
      { question: "What is the cost to Hyderabad?", answer: "Household: ₹6,000-₹22,000, Bike: ₹2,500-₹4,000, Car: ₹6,000-₹9,000." },
      { question: "Transit time to Hyderabad?", answer: "2-3 days standard, express in 1-2 days." },
      { question: "Areas covered in Telangana?", answer: "All Hyderabad areas and Telangana cities covered." },
      { question: "Do you handle fragile items?", answer: "Yes, with special packing and handling." },
      { question: "Insurance coverage?", answer: "Full transit insurance available." }
    ]
  },
  pune: {
    stateName: "Pune",
    stateCode: "pune",
    distance: "840 KM",
    transitDays: "3-4 Days",
    route: "NH48",
    cities: ["Pune", "Pimpri-Chinchwad", "Lonavala", "Satara", "Solapur", "Sangli", "Kolhapur"],
    pricing: { bhk1: "₹8,000 - ₹12,000", bhk2: "₹15,000 - ₹25,000", bike: "₹2,500 - ₹4,500", car: "₹10,000 - ₹15,000" },
    faqs: [
      { question: "Cost from Bangalore to Pune?", answer: "Household: ₹8,000-₹25,000, Bike: ₹2,500-₹4,500, Car: ₹10,000-₹15,000." },
      { question: "Delivery time?", answer: "3-4 days standard delivery." },
      { question: "Pune areas covered?", answer: "All Pune city and nearby areas." },
      { question: "Corporate relocation?", answer: "Yes, office shifting services available." },
      { question: "Packing included?", answer: "Professional packing services included." }
    ]
  },
  kolkata: {
    stateName: "Kolkata",
    stateCode: "kolkata",
    distance: "1,900 KM",
    transitDays: "6-8 Days",
    route: "NH16",
    cities: ["Kolkata", "Howrah", "Salt Lake", "Durgapur", "Asansol", "Siliguri", "Kharagpur"],
    pricing: { bhk1: "₹18,000 - ₹25,000", bhk2: "₹30,000 - ₹45,000", bike: "₹5,000 - ₹7,000", car: "₹18,000 - ₹25,000" },
    faqs: [
      { question: "Cost to Kolkata?", answer: "Household: ₹18,000-₹45,000, Bike: ₹5,000-₹7,000, Car: ₹18,000-₹25,000." },
      { question: "Transit time?", answer: "6-8 days standard delivery." },
      { question: "West Bengal coverage?", answer: "All major cities in West Bengal covered." },
      { question: "Insurance?", answer: "Transit insurance recommended for long distance." },
      { question: "Tracking available?", answer: "GPS tracking for all shipments." }
    ]
  },
  kerala: {
    stateName: "Kerala",
    stateCode: "kerala",
    distance: "550 KM",
    transitDays: "2-3 Days",
    route: "NH275",
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Alappuzha", "Palakkad"],
    pricing: { bhk1: "₹6,000 - ₹10,000", bhk2: "₹12,000 - ₹20,000", bike: "₹2,500 - ₹4,000", car: "₹6,000 - ₹10,000" },
    faqs: [
      { question: "Cost to Kerala?", answer: "Household: ₹6,000-₹20,000, Bike: ₹2,500-₹4,000, Car: ₹6,000-₹10,000." },
      { question: "Transit time?", answer: "2-3 days to all Kerala cities." },
      { question: "Cities covered?", answer: "Kochi, Trivandrum, Calicut and all Kerala cities." },
      { question: "Hill area delivery?", answer: "Yes, including Munnar, Wayanad areas." },
      { question: "Packing service?", answer: "Professional packing available." }
    ]
  },
  rajasthan: {
    stateName: "Rajasthan",
    stateCode: "rajasthan",
    distance: "1,800 KM",
    transitDays: "5-7 Days",
    route: "NH48",
    cities: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner", "Alwar", "Bhilwara"],
    pricing: { bhk1: "₹15,000 - ₹22,000", bhk2: "₹25,000 - ₹40,000", bike: "₹4,500 - ₹6,500", car: "₹15,000 - ₹22,000" },
    faqs: [
      { question: "Cost to Rajasthan?", answer: "Household: ₹15,000-₹40,000, Bike: ₹4,500-₹6,500, Car: ₹15,000-₹22,000." },
      { question: "Transit time?", answer: "5-7 days to Rajasthan cities." },
      { question: "Jaipur delivery?", answer: "Yes, door-to-door delivery in Jaipur and all cities." },
      { question: "Vehicle transport?", answer: "Bike and car transport available." },
      { question: "Commercial cargo?", answer: "Yes, goods transport for businesses." }
    ]
  },
  gujarat: {
    stateName: "Gujarat",
    stateCode: "gujarat",
    distance: "1,500 KM",
    transitDays: "4-6 Days",
    route: "NH48",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Anand"],
    pricing: { bhk1: "₹12,000 - ₹18,000", bhk2: "₹22,000 - ₹35,000", bike: "₹4,000 - ₹6,000", car: "₹12,000 - ₹18,000" },
    faqs: [
      { question: "Cost to Gujarat?", answer: "Household: ₹12,000-₹35,000, Bike: ₹4,000-₹6,000, Car: ₹12,000-₹18,000." },
      { question: "Transit time?", answer: "4-6 days to Gujarat cities." },
      { question: "Ahmedabad service?", answer: "Regular service to Ahmedabad and all Gujarat." },
      { question: "Industrial goods?", answer: "Yes, commercial cargo transport available." },
      { question: "Express delivery?", answer: "Express options available at premium." }
    ]
  },
  uttarpradesh: {
    stateName: "Uttar Pradesh",
    stateCode: "uttar-pradesh",
    distance: "1,900 KM",
    transitDays: "5-7 Days",
    route: "NH44",
    cities: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Prayagraj", "Ghaziabad", "Noida", "Meerut"],
    pricing: { bhk1: "₹15,000 - ₹22,000", bhk2: "₹25,000 - ₹40,000", bike: "₹4,500 - ₹6,500", car: "₹15,000 - ₹23,000" },
    faqs: [
      { question: "Cost to UP?", answer: "Household: ₹15,000-₹40,000, Bike: ₹4,500-₹6,500, Car: ₹15,000-₹23,000." },
      { question: "Transit time?", answer: "5-7 days to UP cities." },
      { question: "Lucknow delivery?", answer: "Door-to-door service to Lucknow and all UP cities." },
      { question: "Noida/Ghaziabad?", answer: "Yes, NCR areas included." },
      { question: "Heavy goods?", answer: "Industrial and heavy goods transport available." }
    ]
  },
  madhyapradesh: {
    stateName: "Madhya Pradesh",
    stateCode: "madhya-pradesh",
    distance: "1,400 KM",
    transitDays: "4-6 Days",
    route: "NH44",
    cities: ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Rewa", "Satna"],
    pricing: { bhk1: "₹12,000 - ₹18,000", bhk2: "₹20,000 - ₹35,000", bike: "₹3,500 - ₹5,500", car: "₹12,000 - ₹18,000" },
    faqs: [
      { question: "Cost to MP?", answer: "Household: ₹12,000-₹35,000, Bike: ₹3,500-₹5,500, Car: ₹12,000-₹18,000." },
      { question: "Transit time?", answer: "4-6 days to MP cities." },
      { question: "Bhopal/Indore service?", answer: "Regular service to all MP cities." },
      { question: "Packing included?", answer: "Yes, professional packing services." },
      { question: "Insurance?", answer: "Transit insurance available." }
    ]
  },
  punjab: {
    stateName: "Punjab",
    stateCode: "punjab",
    distance: "2,400 KM",
    transitDays: "6-8 Days",
    route: "NH44",
    cities: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot"],
    pricing: { bhk1: "₹18,000 - ₹25,000", bhk2: "₹30,000 - ₹45,000", bike: "₹5,000 - ₹7,000", car: "₹18,000 - ₹25,000" },
    faqs: [
      { question: "Cost to Punjab?", answer: "Household: ₹18,000-₹45,000, Bike: ₹5,000-₹7,000, Car: ₹18,000-₹25,000." },
      { question: "Transit time?", answer: "6-8 days to Punjab cities." },
      { question: "Chandigarh service?", answer: "Service to Chandigarh, Ludhiana, Amritsar and all Punjab." },
      { question: "Safe transport?", answer: "GPS tracking and insurance for all shipments." },
      { question: "Regular service?", answer: "Weekly departures to Punjab." }
    ]
  },
  haryana: {
    stateName: "Haryana",
    stateCode: "haryana",
    distance: "2,200 KM",
    transitDays: "5-7 Days",
    route: "NH44",
    cities: ["Gurgaon", "Faridabad", "Panipat", "Ambala", "Karnal", "Rohtak", "Hisar", "Sonipat"],
    pricing: { bhk1: "₹15,000 - ₹22,000", bhk2: "₹25,000 - ₹40,000", bike: "₹4,500 - ₹6,500", car: "₹15,000 - ₹22,000" },
    faqs: [
      { question: "Cost to Haryana?", answer: "Household: ₹15,000-₹40,000, Bike: ₹4,500-₹6,500, Car: ₹15,000-₹22,000." },
      { question: "Transit time?", answer: "5-7 days to Haryana." },
      { question: "Gurgaon/Faridabad?", answer: "Part of NCR - regular service available." },
      { question: "Corporate shifting?", answer: "Office relocation services available." },
      { question: "Insurance?", answer: "Full coverage insurance available." }
    ]
  },
  goa: {
    stateName: "Goa",
    stateCode: "goa",
    distance: "560 KM",
    transitDays: "2-3 Days",
    route: "NH48",
    cities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Calangute", "Candolim"],
    pricing: { bhk1: "₹6,000 - ₹10,000", bhk2: "₹12,000 - ₹20,000", bike: "₹2,500 - ₹4,000", car: "₹6,000 - ₹10,000" },
    faqs: [
      { question: "Cost to Goa?", answer: "Household: ₹6,000-₹20,000, Bike: ₹2,500-₹4,000, Car: ₹6,000-₹10,000." },
      { question: "Transit time?", answer: "2-3 days to Goa." },
      { question: "All Goa areas?", answer: "Yes, North and South Goa covered." },
      { question: "Bike transport?", answer: "Safe enclosed bike transport available." },
      { question: "Small loads?", answer: "Mini truck for small shipments available." }
    ]
  },
  odisha: {
    stateName: "Odisha",
    stateCode: "odisha",
    distance: "1,400 KM",
    transitDays: "4-6 Days",
    route: "NH16",
    cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"],
    pricing: { bhk1: "₹12,000 - ₹18,000", bhk2: "₹20,000 - ₹35,000", bike: "₹3,500 - ₹5,500", car: "₹12,000 - ₹18,000" },
    faqs: [
      { question: "Cost to Odisha?", answer: "Household: ₹12,000-₹35,000, Bike: ₹3,500-₹5,500, Car: ₹12,000-₹18,000." },
      { question: "Transit time?", answer: "4-6 days to Odisha cities." },
      { question: "Bhubaneswar service?", answer: "Regular service to Bhubaneswar and all Odisha." },
      { question: "Industrial goods?", answer: "Yes, commercial cargo available." },
      { question: "Coastal route?", answer: "Via NH16 coastal highway." }
    ]
  },
  andhrapradesh: {
    stateName: "Andhra Pradesh",
    stateCode: "andhra-pradesh",
    distance: "650 KM",
    transitDays: "2-4 Days",
    route: "NH44",
    cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Rajahmundry", "Kakinada"],
    pricing: { bhk1: "₹7,000 - ₹12,000", bhk2: "₹14,000 - ₹25,000", bike: "₹2,500 - ₹4,000", car: "₹7,000 - ₹12,000" },
    faqs: [
      { question: "Cost to AP?", answer: "Household: ₹7,000-₹25,000, Bike: ₹2,500-₹4,000, Car: ₹7,000-₹12,000." },
      { question: "Transit time?", answer: "2-4 days to AP cities." },
      { question: "Vizag/Vijayawada?", answer: "Regular service to all AP cities." },
      { question: "Tirupati service?", answer: "Yes, service available to Tirupati." },
      { question: "Express available?", answer: "Express delivery options available." }
    ]
  },
  bihar: {
    stateName: "Bihar",
    stateCode: "bihar",
    distance: "1,800 KM",
    transitDays: "5-7 Days",
    route: "NH44/NH19",
    cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Purnia", "Bihar Sharif"],
    pricing: { bhk1: "₹15,000 - ₹22,000", bhk2: "₹25,000 - ₹40,000", bike: "₹4,500 - ₹6,500", car: "₹15,000 - ₹22,000" },
    faqs: [
      { question: "Cost to Bihar?", answer: "Household: ₹15,000-₹40,000, Bike: ₹4,500-₹6,500, Car: ₹15,000-₹22,000." },
      { question: "Transit time?", answer: "5-7 days to Bihar." },
      { question: "Patna delivery?", answer: "Door-to-door service to Patna and all Bihar." },
      { question: "Safe transport?", answer: "Fully insured and GPS tracked." },
      { question: "Regular service?", answer: "Weekly departures available." }
    ]
  },
  jharkhand: {
    stateName: "Jharkhand",
    stateCode: "jharkhand",
    distance: "1,600 KM",
    transitDays: "5-7 Days",
    route: "NH44/NH33",
    cities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh", "Deoghar", "Giridih"],
    pricing: { bhk1: "₹14,000 - ₹20,000", bhk2: "₹24,000 - ₹38,000", bike: "₹4,000 - ₹6,000", car: "₹14,000 - ₹20,000" },
    faqs: [
      { question: "Cost to Jharkhand?", answer: "Household: ₹14,000-₹38,000, Bike: ₹4,000-₹6,000, Car: ₹14,000-₹20,000." },
      { question: "Transit time?", answer: "5-7 days to Jharkhand." },
      { question: "Ranchi/Jamshedpur?", answer: "Service to all major Jharkhand cities." },
      { question: "Industrial areas?", answer: "Service to industrial zones available." },
      { question: "Insurance?", answer: "Transit insurance available." }
    ]
  },
  uttarakhand: {
    stateName: "Uttarakhand",
    stateCode: "uttarakhand",
    distance: "2,300 KM",
    transitDays: "6-8 Days",
    route: "NH44",
    cities: ["Dehradun", "Haridwar", "Rishikesh", "Nainital", "Haldwani", "Roorkee", "Mussoorie"],
    pricing: { bhk1: "₹18,000 - ₹25,000", bhk2: "₹28,000 - ₹45,000", bike: "₹5,000 - ₹7,000", car: "₹18,000 - ₹25,000" },
    faqs: [
      { question: "Cost to Uttarakhand?", answer: "Household: ₹18,000-₹45,000, Bike: ₹5,000-₹7,000, Car: ₹18,000-₹25,000." },
      { question: "Transit time?", answer: "6-8 days to Uttarakhand." },
      { question: "Dehradun service?", answer: "Service to Dehradun, Haridwar and all cities." },
      { question: "Hill station delivery?", answer: "Yes, including Nainital, Mussoorie." },
      { question: "Safe roads?", answer: "Experienced drivers for hill terrain." }
    ]
  },
  chhattisgarh: {
    stateName: "Chhattisgarh",
    stateCode: "chhattisgarh",
    distance: "1,200 KM",
    transitDays: "4-5 Days",
    route: "NH44",
    cities: ["Raipur", "Bhilai", "Bilaspur", "Durg", "Korba", "Rajnandgaon", "Jagdalpur"],
    pricing: { bhk1: "₹10,000 - ₹15,000", bhk2: "₹18,000 - ₹30,000", bike: "₹3,500 - ₹5,000", car: "₹10,000 - ₹15,000" },
    faqs: [
      { question: "Cost to Chhattisgarh?", answer: "Household: ₹10,000-₹30,000, Bike: ₹3,500-₹5,000, Car: ₹10,000-₹15,000." },
      { question: "Transit time?", answer: "4-5 days to Chhattisgarh." },
      { question: "Raipur/Bhilai?", answer: "Regular service to industrial cities." },
      { question: "Industrial cargo?", answer: "Yes, commercial goods transport." },
      { question: "Insurance?", answer: "Full transit insurance available." }
    ]
  }
};

export const relatedRoutes = [
  { name: "Bangalore to Delhi", url: "/bangalore-to-delhi-transport" },
  { name: "Bangalore to Mumbai", url: "/bangalore-to-mumbai-transport" },
  { name: "Bangalore to Chennai", url: "/bangalore-to-chennai-transport" },
  { name: "Bangalore to Hyderabad", url: "/bangalore-to-hyderabad-transport" },
  { name: "Bangalore to Pune", url: "/bangalore-to-pune-transport" },
  { name: "Bangalore to Kolkata", url: "/bangalore-to-kolkata-transport" }
];
