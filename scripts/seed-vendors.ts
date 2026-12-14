
import { Client, Databases, ID } from "node-appwrite";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

// ==========================================
// 1. Appwrite Configuration
// ==========================================

function getRequiredEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
}

const client = new Client()
    .setEndpoint(getRequiredEnv("EXPO_PUBLIC_APPWRITE_ENDPOINT"))
    .setProject(getRequiredEnv("EXPO_PUBLIC_APPWRITE_PROJECT_ID"))
    .setKey(getRequiredEnv("APPWRITE_API_KEY"));

const databases = new Databases(client);

const DATABASE_ID = getRequiredEnv("APPWRITE_DATABASE_ID");

const CATEGORY_VENDORS_COLLECTION_ID = getRequiredEnv(
    "APPWRITE_CATEGORY_VENDORS_COLLECTION_ID"
);

const VENDORS_COLLECTION_ID = getRequiredEnv(
    "APPWRITE_VENDORS_COLLECTION_ID"
);

// ==========================================
// 2. Seed Data
// ==========================================

const seedData = [
    {
        category: "Smartphones",
        vendors: [
            { name: "Apple", domain: "apple.com" },
            { name: "Samsung", domain: "samsung.com" },
        ],
    },
    {
        category: "Laptops & Computers",
        vendors: [
            { name: "Dell", domain: "dell.com" },
            { name: "Lenovo", domain: "lenovo.com" },
        ],
    },
    {
        category: "Televisions",
        vendors: [
            { name: "LG", domain: "lg.com" },
            { name: "Sony", domain: "sony.com" },
        ],
    },
    {
        category: "Gaming",
        vendors: [
            { name: "PlayStation", domain: "playstation.com" },
            { name: "Xbox", domain: "xbox.com" },
        ],
    },
    {
        category: "Audio & Headphones",
        vendors: [
            { name: "Bose", domain: "bose.com" },
            { name: "JBL", domain: "jbl.com" },
        ],
    },
    {
        category: "Cameras",
        vendors: [
            { name: "Canon", domain: "canon.com" },
            { name: "Nikon", domain: "nikon.com" },
        ],
    },
    {
        category: "Smartwatches",
        vendors: [
            { name: "Garmin", domain: "garmin.com" },
            { name: "Fitbit", domain: "fitbit.com" },
        ],
    },
    {
        category: "Networking",
        vendors: [
            { name: "Cisco", domain: "cisco.com" },
            { name: "TP-Link", domain: "tp-link.com" },
        ],
    },
    {
        category: "Printers",
        vendors: [
            { name: "Epson", domain: "epson.com" },
            { name: "HP", domain: "hp.com" },
        ],
    },
    {
        category: "Storage Devices",
        vendors: [
            { name: "Western Digital", domain: "westerndigital.com" },
            { name: "Seagate", domain: "seagate.com" },
        ],
    },
    {
        category: "Sportswear",
        vendors: [
            { name: "Nike", domain: "nike.com" },
            { name: "Adidas", domain: "adidas.com" },
        ],
    },
    {
        category: "Fashion",
        vendors: [
            { name: "Puma", domain: "puma.com" },
            { name: "New Balance", domain: "newbalance.com" },
        ],
    },
    {
        category: "Luxury Fashion",
        vendors: [
            { name: "Gucci", domain: "gucci.com" },
            { name: "Prada", domain: "prada.com" },
        ],
    },
    {
        category: "Beauty & Cosmetics",
        vendors: [
            { name: "L'Oréal", domain: "loreal.com" },
            { name: "Maybelline", domain: "maybelline.com" },
        ],
    },
    {
        category: "Grocery",
        vendors: [
            { name: "Walmart", domain: "walmart.com" },
            { name: "Tesco", domain: "tesco.com" },
        ],
    },
    {
        category: "Beverages",
        vendors: [
            { name: "Coca-Cola", domain: "coca-cola.com" },
            { name: "Pepsi", domain: "pepsi.com" },
        ],
    },
    {
        category: "Coffee",
        vendors: [
            { name: "Starbucks", domain: "starbucks.com" },
            { name: "Nespresso", domain: "nespresso.com" },
        ],
    },
    {
        category: "Food Delivery",
        vendors: [
            { name: "DoorDash", domain: "doordash.com" },
            { name: "Uber Eats", domain: "ubereats.com" },
        ],
    },
    {
        category: "Books & Publishing",
        vendors: [
            { name: "O'Reilly", domain: "oreilly.com" },
            { name: "Penguin Books", domain: "penguinrandomhouse.com" },
        ],
    },
    {
        category: "Online Education",
        vendors: [
            { name: "Coursera", domain: "coursera.org" },
            { name: "Udemy", domain: "udemy.com" },
        ],
    },
    {
        category: "Home & Furniture",
        vendors: [
            { name: "IKEA", domain: "ikea.com" },
            { name: "Wayfair", domain: "wayfair.com" },
        ],
    },
    {
        category: "Home Appliances",
        vendors: [
            { name: "Bosch", domain: "bosch.com" },
            { name: "Whirlpool", domain: "whirlpool.com" },
        ],
    },
    {
        category: "Automotive",
        vendors: [
            { name: "Toyota", domain: "toyota.com" },
            { name: "Honda", domain: "honda.com" },
        ],
    },
    {
        category: "Electric Vehicles",
        vendors: [
            { name: "Tesla", domain: "tesla.com" },
            { name: "Rivian", domain: "rivian.com" },
        ],
    },
    {
        category: "Tires & Automotive Parts",
        vendors: [
            { name: "Michelin", domain: "michelin.com" },
            { name: "Bosch", domain: "bosch.com" },
        ],
    },
    {
        category: "Outdoor & Camping",
        vendors: [
            { name: "The North Face", domain: "thenorthface.com" },
            { name: "Patagonia", domain: "patagonia.com" },
        ],
    },
    {
        category: "Toys & Games",
        vendors: [
            { name: "LEGO", domain: "lego.com" },
            { name: "Mattel", domain: "mattel.com" },
        ],
    },
    {
        category: "Baby Care",
        vendors: [
            { name: "Pampers", domain: "pampers.com" },
            { name: "Huggies", domain: "huggies.com" },
        ],
    },
    {
        category: "Pet Supplies",
        vendors: [
            { name: "Purina", domain: "purina.com" },
            { name: "Petco", domain: "petco.com" },
        ],
    },
    {
        category: "Payment Services",
        vendors: [
            { name: "Visa", domain: "visa.com" },
            { name: "Mastercard", domain: "mastercard.com" },
        ],
    },
];

// ==========================================
// 3. Random Brand Image URL
// ==========================================

function getRandomBrandImage(domain: string): string {
    const imageSources = [
        `https://www.google.com/s2/favicons?domain=${domain}&sz=256`,
        `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    ];

    const randomIndex = Math.floor(
        Math.random() * imageSources.length
    );

    return imageSources[randomIndex];
}

// ==========================================
// 4. Random Rating
// ==========================================

function getRandomRating(): number {
    return Math.floor(Math.random() * 5) + 1;
}

// ==========================================
// 5. Seed Database
// ==========================================

async function seed() {
    let categoryCount = 0;
    let vendorCount = 0;

    try {
        console.log("\nStarting vendors seeding...\n");

        for (const item of seedData) {
            // Create category
            const category = await databases.createDocument(
                DATABASE_ID,
                CATEGORY_VENDORS_COLLECTION_ID,
                ID.unique(),
                {
                    name: item.category,
                }
            );

            categoryCount++;

            console.log(
                `[${categoryCount}/30] Category created: ${item.category}`
            );

            // Create vendors belonging to this category
            for (const vendor of item.vendors) {
                await databases.createDocument(
                    DATABASE_ID,
                    VENDORS_COLLECTION_ID,
                    ID.unique(),
                    {
                        category_vendor_id: category.$id,
                        name: vendor.name,
                        image_url: getRandomBrandImage(vendor.domain),
                        rating: getRandomRating(),
                    }
                );

                vendorCount++;

                console.log(
                    `[${vendorCount}/60] Vendor created: ${vendor.name}`
                );
            }
        }

        console.log("\n================================");
        console.log("Seeding completed successfully!");
        console.log("================================");
        console.log(`Categories: ${categoryCount}/30`);
        console.log(`Vendors: ${vendorCount}/60`);
        console.log(`Total records: ${categoryCount + vendorCount}`);
    } catch (error) {
        console.error("\nSeeding failed:", error);

        console.log("\nProgress before failure:");
        console.log(`Categories created: ${categoryCount}`);
        console.log(`Vendors created: ${vendorCount}`);
    }
}

// ==========================================
// 6. Execute
// ==========================================

seed();
