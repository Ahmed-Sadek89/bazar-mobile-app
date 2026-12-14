import { Client, Databases, ID, Query } from "node-appwrite";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const requiredEnv = (name: string): string => {
    const value = process.env[name];
    if (!value) throw new Error(`Missing environment variable: ${name}`);
    return value;
};

const client = new Client()
    .setEndpoint(requiredEnv("EXPO_PUBLIC_APPWRITE_ENDPOINT"))
    .setProject(requiredEnv("EXPO_PUBLIC_APPWRITE_PROJECT_ID"))
    .setKey(requiredEnv("APPWRITE_API_KEY"));

const databases = new Databases(client);

const DATABASE_ID = requiredEnv("APPWRITE_DATABASE_ID");
const AUTHORS_COLLECTION_ID = requiredEnv("APPWRITE_AUTHORS_COLLECTION_ID");
const CATEGORY_AUTHORS_COLLECTION_ID = requiredEnv(
    "APPWRITE_CATEGORY_AUTHOR_COLLECTION_ID",
);

const authors = [
    { name: "James Wilson", gender: "men", image: 1, specialty: "Contemporary fiction" },
    { name: "Olivia Bennett", gender: "women", image: 1, specialty: "Historical fiction" },
    { name: "Ethan Brooks", gender: "men", image: 2, specialty: "Science fiction" },
    { name: "Sophia Carter", gender: "women", image: 2, specialty: "Romance" },
    { name: "Benjamin Hayes", gender: "men", image: 3, specialty: "Mystery and thriller" },
    { name: "Isabella Reed", gender: "women", image: 3, specialty: "Fantasy" },
    { name: "Lucas Foster", gender: "men", image: 4, specialty: "Personal development" },
    { name: "Mia Collins", gender: "women", image: 4, specialty: "Children's literature" },
    { name: "Henry Mitchell", gender: "men", image: 5, specialty: "History" },
    { name: "Charlotte Parker", gender: "women", image: 5, specialty: "Poetry" },
    { name: "Alexander Murphy", gender: "men", image: 6, specialty: "Philosophy" },
    { name: "Amelia Cooper", gender: "women", image: 6, specialty: "Psychology" },
    { name: "Daniel Richardson", gender: "men", image: 7, specialty: "Business" },
    { name: "Harper Evans", gender: "women", image: 7, specialty: "Education" },
    { name: "Matthew Stewart", gender: "men", image: 8, specialty: "Biography" },
    { name: "Evelyn Morris", gender: "women", image: 8, specialty: "Young adult" },
    { name: "Samuel Rogers", gender: "men", image: 9, specialty: "Adventure" },
    { name: "Abigail Cook", gender: "women", image: 9, specialty: "Cooking" },
    { name: "David Bailey", gender: "men", image: 10, specialty: "Travel writing" },
    { name: "Emily Rivera", gender: "women", image: 10, specialty: "Literary fiction" },
    { name: "Joseph Kelly", gender: "men", image: 11, specialty: "Technology" },
    { name: "Elizabeth Ward", gender: "women", image: 11, specialty: "Health and wellness" },
    { name: "Andrew Torres", gender: "men", image: 12, specialty: "Politics" },
    { name: "Sofia Peterson", gender: "women", image: 12, specialty: "Art and design" },
    { name: "Christopher Gray", gender: "men", image: 13, specialty: "Crime fiction" },
    { name: "Avery Ramirez", gender: "women", image: 13, specialty: "Memoir" },
    { name: "Joshua James", gender: "men", image: 14, specialty: "Economics" },
    { name: "Ella Watson", gender: "women", image: 14, specialty: "Nature writing" },
    { name: "Nathan Brooks", gender: "men", image: 15, specialty: "Religion and spirituality" },
    { name: "Scarlett Kelly", gender: "women", image: 15, specialty: "Drama" },
    { name: "Ryan Sanders", gender: "men", image: 16, specialty: "Graphic novels" },
    { name: "Grace Price", gender: "women", image: 16, specialty: "Science" },
    { name: "Anthony Bennett", gender: "men", image: 17, specialty: "Sports" },
    { name: "Chloe Wood", gender: "women", image: 17, specialty: "Music" },
    { name: "Jonathan Barnes", gender: "men", image: 18, specialty: "Architecture" },
    { name: "Victoria Ross", gender: "women", image: 18, specialty: "Culture" },
    { name: "Christian Henderson", gender: "men", image: 19, specialty: "Short stories" },
    { name: "Lily Coleman", gender: "women", image: 19, specialty: "Romance" },
    { name: "Aaron Jenkins", gender: "men", image: 20, specialty: "Mystery and thriller" },
    { name: "Zoey Perry", gender: "women", image: 20, specialty: "Fantasy" },
    { name: "Thomas Powell", gender: "men", image: 21, specialty: "Contemporary fiction" },
    { name: "Hannah Long", gender: "women", image: 21, specialty: "Historical fiction" },
    { name: "Charles Patterson", gender: "men", image: 22, specialty: "Science fiction" },
    { name: "Nora Hughes", gender: "women", image: 22, specialty: "Personal development" },
    { name: "Jack Flores", gender: "men", image: 23, specialty: "Children's literature" },
    { name: "Addison Washington", gender: "women", image: 23, specialty: "Poetry" },
    { name: "Dylan Butler", gender: "men", image: 24, specialty: "History" },
    { name: "Lucy Simmons", gender: "women", image: 24, specialty: "Philosophy" },
    { name: "Owen Foster", gender: "men", image: 25, specialty: "Psychology" },
    { name: "Stella Gonzales", gender: "women", image: 25, specialty: "Business" },
    { name: "Gabriel Bryant", gender: "men", image: 26, specialty: "Education" },
    { name: "Natalie Alexander", gender: "women", image: 26, specialty: "Biography" },
    { name: "Isaac Russell", gender: "men", image: 27, specialty: "Adventure" },
    { name: "Leah Griffin", gender: "women", image: 27, specialty: "Cooking" },
    { name: "Julian Diaz", gender: "men", image: 28, specialty: "Travel writing" },
    { name: "Audrey Hayes", gender: "women", image: 28, specialty: "Literary fiction" },
    { name: "Leo Myers", gender: "men", image: 29, specialty: "Technology" },
    { name: "Claire Ford", gender: "women", image: 29, specialty: "Health and wellness" },
    { name: "Caleb Hamilton", gender: "men", image: 30, specialty: "Art and design" },
    { name: "Penelope Graham", gender: "women", image: 30, specialty: "Memoir" },
];

const descriptions = [
    "An award-winning writer known for clear storytelling and memorable characters.",
    "A passionate author who explores meaningful ideas through engaging books.",
    "A bestselling writer whose work has inspired readers around the world.",
    "An experienced author who brings research, creativity, and fresh perspectives together.",
    "A celebrated storyteller with a distinctive voice and a love of lifelong learning.",
    "A published writer dedicated to creating thoughtful and accessible literature.",
];

async function seedAuthors() {
    console.log("Fetching author categories...");

    const categoryResponse = await databases.listDocuments(
        DATABASE_ID,
        CATEGORY_AUTHORS_COLLECTION_ID,
        [Query.limit(100)],
    );

    const categories = categoryResponse.documents;
    if (categories.length === 0) {
        throw new Error(
            "The category_authors collection is empty. Seed categories before seeding authors.",
        );
    }

    console.log(`Found ${categories.length} author categories.`);
    console.log(`Creating ${authors.length} authors...`);

    let created = 0;
    let failed = 0;

    for (const [index, author] of authors.entries()) {
        // Distribute authors across the existing categories.
        const category = categories[index % categories.length];
        const imageUrl = `https://randomuser.me/api/portraits/${author.gender}/${author.image}.jpg`;

        try {
            await databases.createDocument(
                DATABASE_ID,
                AUTHORS_COLLECTION_ID,
                ID.unique(),
                {
                    name: author.name,
                    about: `${author.name} is ${descriptions[index % descriptions.length].toLowerCase()}`,
                    short_description: `Author specializing in ${author.specialty.toLowerCase()}.`,
                    image_url: imageUrl,
                    rating: 1 + ((index * 7) % 5),
                    // This must be the document ID from category_authors.
                    category_author_id: category.$id,
                },
            );

            created += 1;
            console.log(`[${created}/${authors.length}] Created ${author.name}`);
        } catch (error) {
            failed += 1;
            console.error(`Failed to create ${author.name}:`, error);
        }
    }

    console.log("\nSeeding finished.");
    console.log(`Created: ${created}`);
    console.log(`Failed: ${failed}`);
}

seedAuthors().catch((error) => {
    console.error("Author seeding failed:", error);
    process.exitCode = 1;
});
