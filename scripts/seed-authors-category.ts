
import { Client, Databases, ID } from "node-appwrite";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const databases = new Databases(client);

const DATABASE_ID = process.env.APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.APPWRITE_CATEGORY_AUTHOR_COLLECTION_ID!;


const authors = [
    { name: "Poets" },
    { name: "Playwrights" },
    { name: "Novelists" },
    { name: "Journalists" },
    { name: "Essayists" },
    { name: "Short Story Writers" },
    { name: "Screenwriters" },
    { name: "Historians" },
    { name: "Philosophers" },
    { name: "Biographers" },
    { name: "Memoirists" },
    { name: "Literary Critics" },
    { name: "Science Fiction Writers" },
    { name: "Fantasy Writers" },
    { name: "Mystery Writers" },
    { name: "Romance Writers" },
    { name: "Children's Authors" },
    { name: "Academic Writers" },
    { name: "Travel Writers" },
    { name: "Political Writers" },
    { name: "Religious Writers" },
    { name: "Satirists" },
    { name: "Columnists" },
    { name: "Translators" },
    { name: "Screenplay Authors" },
    { name: "Horror Writers" },
    { name: "Historical Fiction Writers" },
    { name: "Self-Help Authors" },
    { name: "Educational Writers" },
    { name: "Autobiographers" },
];

async function seedAuthors() {
    let successCount = 0;
    let errorCount = 0;

    for (const author of authors) {
        try {
            await databases.createDocument({
                databaseId: DATABASE_ID,
                collectionId: COLLECTION_ID,
                documentId: ID.unique(),
                data: author
            });

            successCount++;
            console.log(`Created: ${author.name}`);
        } catch (error) {
            errorCount++;
            console.error(`Failed: ${author.name}`, error);
        }
    }

    console.log("\nSeeding completed!");
    console.log(`Success: ${successCount}`);
    console.log(`Failed: ${errorCount}`);
}

seedAuthors();
