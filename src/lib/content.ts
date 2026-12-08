export const services = [
  { id: "management", n: "01", title: "Property management", body: "Day-to-day oversight of your property and a single point of contact for everything it needs, so nothing falls between the cracks.", inc: ["Maintenance coordination", "Repairs & suppliers", "Owner liaison"] },
  { id: "listing", n: "02", title: "Listing optimisation", body: "Listings that rank well, convert browsers into bookings and set honest expectations for every guest.", inc: ["Photography direction", "Titles, copy & amenities", "Airbnb, Booking.com, Vrbo"] },
  { id: "guests", n: "03", title: "Guest communication & reservations", body: "Every enquiry answered and every booking managed — from the first message through check-in to checkout.", inc: ["Enquiries & bookings", "Check-in support", "House rules"] },
  { id: "housekeeping", n: "04", title: "Housekeeping supervision", body: "Turnovers cleaned and presented to a consistent, hotel-grade standard, supervised by our team.", inc: ["Turnover scheduling", "Linen & supplies", "Presentation standards"] },
  { id: "quality", n: "05", title: "Quality control", body: "Routine inspections and checklists so every stay matches the listing — and small issues are caught early.", inc: ["Inspection checklists", "Issue reporting", "Preventive upkeep"] },
  { id: "pricing", n: "06", title: "Pricing & occupancy optimisation", body: "Nightly rates tuned to season, local events and demand, balancing occupancy with revenue.", inc: ["Dynamic pricing", "Minimum-stay rules", "Occupancy monitoring"] },
  { id: "marketing", n: "07", title: "Digital marketing", body: "Visibility beyond the booking platforms to bring in direct and returning guests.", inc: ["Social presence", "Repeat-guest outreach", "Content"] },
  { id: "reporting", n: "08", title: "Performance reporting", body: "Clear monthly reports on how your property is performing — what it earned, what it cost and what guests said.", inc: ["Monthly owner report", "Occupancy & revenue", "Reviews & costs"] },
] as const;

export const platforms = ["Airbnb", "Booking.com", "Vrbo"] as const;

export const featuredServices = [
  { id: "listing", n: "01", title: "Listing optimisation", body: "Setup and optimisation across Airbnb, Booking.com and Vrbo." },
  { id: "guests", n: "02", title: "Guest communication", body: "Enquiries, reservations and support handled every day." },
  { id: "pricing", n: "03", title: "Pricing & occupancy", body: "Rates tuned to season, events and demand." },
  { id: "reporting", n: "04", title: "Performance reporting", body: "Clear monthly numbers on how your property performs." },
] as const;

export const stepsShort = [
  { n: "1", title: "Assess", body: "We visit and estimate earning potential." },
  { n: "2", title: "Prepare", body: "Setup, photography and listings go live." },
  { n: "3", title: "Host", body: "Guests, cleaning and pricing, day to day." },
  { n: "4", title: "Report", body: "Payouts and a clear monthly report." },
] as const;

export const homePromises = [
  { title: "Higher, steadier income", body: "Pricing and occupancy managed actively." },
  { title: "Your property cared for", body: "Supervised housekeeping and regular inspections." },
  { title: "Full transparency", body: "Straightforward reporting on every booking and expense." },
] as const;

export const steps = [
  { n: "1", title: "Assess", body: "We visit your property, understand your goals and look at its location, layout and condition to estimate realistic earning potential.", out: ["An on-site visit", "An earnings estimate", "A management proposal"] },
  { n: "2", title: "Prepare", body: "We get the property guest-ready: setup and styling guidance, photography direction, and listings written and launched across the platforms.", out: ["Readiness checklist", "Professional listings", "Pricing set for launch"] },
  { n: "3", title: "Host", body: "Our team runs the day to day — guest messages, reservations, turnovers, inspections and rate adjustments — to a consistent standard.", out: ["Guest communication", "Supervised housekeeping", "Active pricing"] },
  { n: "4", title: "Report", body: "You receive your payouts and a clear monthly report on occupancy, revenue, reviews and costs, with recommendations for what comes next.", out: ["Monthly performance report", "Transparent costs", "Next-step recommendations"] },
] as const;

export const rhythm = [
  { when: "Every booking", items: ["Guest messages and check-in support", "Turnover clean and presentation", "Post-stay inspection"] },
  { when: "Every week", items: ["Pricing and availability review", "Quality and maintenance checks", "Review responses"] },
  { when: "Every month", items: ["Owner performance report", "Payout and cost summary", "Recommendations"] },
] as const;

export const ownerPromises = [
  { n: "01", title: "Higher, steadier income", body: "Pricing and occupancy are managed actively against season and demand — never set and forgotten." },
  { n: "02", title: "Your property cared for", body: "Supervised housekeeping and routine quality inspections protect the condition of your investment." },
  { n: "03", title: "Guests who come back", body: "Responsive, warm hospitality earns strong reviews — and reviews bring the next booking." },
  { n: "04", title: "Full transparency", body: "Straightforward reporting on every booking, payout and expense, every month." },
] as const;

export const propertyTypes = [
  { slot: "type-apartment", title: "Apartments", body: "City units suited to business and leisure travellers." },
  { slot: "type-house", title: "Houses & villas", body: "Family and group stays with more space to look after." },
  { slot: "type-serviced", title: "Serviced units", body: "Furnished units ready for short and extended stays." },
  { slot: "type-portfolio", title: "Portfolios", body: "Multiple properties managed to one consistent standard." },
] as const;

export const reportRows = [
  { k: "Occupancy", v: "Nights booked, and how they compare with last month." },
  { k: "Revenue", v: "Earnings by platform and average nightly rate." },
  { k: "Reviews", v: "What guests said, and how we responded." },
  { k: "Costs", v: "Cleaning, supplies and maintenance, itemised." },
] as const;

export const nextSteps = [
  { n: "1", title: "We review", body: "We look over your details and reply within one working day." },
  { n: "2", title: "We visit", body: "An on-site assessment of the property and its potential." },
  { n: "3", title: "We propose", body: "A clear management plan and earnings estimate for you to consider." },
] as const;

export const propertyTypeOptions = ["Apartment", "House / villa", "Serviced unit", "Portfolio"] as const;
export type PropertyTypeOption = (typeof propertyTypeOptions)[number];

export const goals = [
  { title: "Profitable investments", body: "We turn properties into well-managed short-term rentals that earn more, more consistently — and hold their value." },
  { title: "Exceptional guest experiences", body: "Every guest should feel valued, welcomed, respected and genuinely cared for — from the first message to checkout." },
  { title: "A stronger industry", body: "We are raising the standard of short-term rental management in Uganda and across East Africa." },
] as const;

export const values = [
  { title: "Excellence", body: "Not simply meeting expectations, but consistently exceeding them." },
  { title: "Attention to detail", body: "The small things — a clean turnover, a timely reply — that make a stay memorable." },
  { title: "Professionalism", body: "Clear standards, clear reporting and a team that takes pride in its work." },
  { title: "A personal touch", body: "Hospitality that feels genuine, so every interaction is meaningful." },
] as const;

/** Message from the Chief Executive Officer (supplied by the client). */
export const ceoMessage = [
  "At Dawn Hospitality, we believe that exceptional hospitality begins with an exceptional customer experience. Our philosophy is built on the understanding that every guest deserves more than just quality service; they deserve to feel valued, welcomed, respected, and genuinely cared for. We are committed to creating memorable experiences through excellence, attention to detail, professionalism, and a personal touch in everything we do. For us, hospitality is not simply about meeting expectations; it is about consistently exceeding them and making every interaction meaningful.",
  "As we continue to grow, our commitment remains firmly rooted in delivering outstanding service, building lasting relationships, and creating experiences that inspire trust and loyalty. I believe that our people are our greatest strength and that a culture of excellence starts with every member of our team taking pride in what they do. At Dawn Hospitality, we strive to set a standard where every guest feels special, every experience tells a story, and every visit leaves a lasting impression.",
  "Thank you for choosing Dawn Hospitality. We look forward to welcoming you and making every experience exceptional.",
] as const;
