
import { Client, Databases, ID, Query } from "node-appwrite";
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
    .setKey(getRequiredEnv("EXPO_PUBLIC_APPWRITE_API_KEY"));

const databases = new Databases(client);

const DATABASE_ID = getRequiredEnv("EXPO_PUBLIC_APPWRITE_DATABASE_ID");

const CATEGORY_BOOKS_COLLECTION_ID = getRequiredEnv(
    "EXPO_PUBLIC_APPWRITE_CATEGORY_BOOKS_COLLECTION_ID"
);

const BOOKS_COLLECTION_ID = getRequiredEnv(
    "EXPO_PUBLIC_APPWRITE_BOOKS_COLLECTION_ID"
);

const VENDORS_COLLECTION_ID = getRequiredEnv(
    "EXPO_PUBLIC_APPWRITE_VENDORS_COLLECTION_ID"
);

const AUTHORS_COLLECTION_ID = getRequiredEnv(
    "EXPO_PUBLIC_APPWRITE_AUTHORS_COLLECTION_ID"
);

const RECORDS_LIMIT = 60;
const BOOKS_LIMIT = 80;

// ==========================================
// 2. Category Books Seed Data (60)
// ==========================================

const categoryBooks = [
    "Fiction",
    "Science Fiction",
    "Fantasy",
    "Mystery",
    "Thriller",
    "Romance",
    "Historical Fiction",
    "Horror",
    "Adventure",
    "Crime",
    "Literary Fiction",
    "Young Adult",
    "Children's Books",
    "Comics & Graphic Novels",
    "Poetry",
    "Drama",
    "Biography",
    "Autobiography",
    "Memoir",
    "History",
    "World History",
    "Philosophy",
    "Psychology",
    "Self-Help",
    "Personal Development",
    "Business",
    "Economics",
    "Finance & Investing",
    "Marketing",
    "Entrepreneurship",
    "Computer Science",
    "Programming",
    "Web Development",
    "Software Engineering",
    "Artificial Intelligence",
    "Data Science",
    "Cybersecurity",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Medicine",
    "Health & Fitness",
    "Nutrition",
    "Cooking",
    "Travel",
    "Geography",
    "Education",
    "Language Learning",
    "English Learning",
    "Art & Design",
    "Photography",
    "Music",
    "Religion & Spirituality",
    "Politics",
    "Law",
    "Environment",
    "Nature",
    "Sports",
    "Reference Books",
];

// ==========================================
// 3. Books Seed Data (80)
// ==========================================

const books = [
    {
        name: "The Psychology of Money",
        about: "Explores how personal behavior, emotions, and psychology influence financial decisions.",
    },
    {
        name: "Rich Dad Poor Dad",
        about: "A personal finance book about financial education, investing, and building wealth.",
    },
    {
        name: "Deep Work",
        about: "Explains how focused work without distractions can improve productivity and professional success.",
    },
    {
        name: "The 7 Habits of Highly Effective People",
        about: "A framework for personal and professional effectiveness based on seven essential habits.",
    },
    {
        name: "Think and Grow Rich",
        about: "A classic personal development book about mindset, ambition, and achieving goals.",
    },
    {
        name: "The Power of Habit",
        about: "Explores the science behind habits and how they influence individuals and organizations.",
    },
    {
        name: "How to Win Friends and Influence People",
        about: "A practical guide to communication, relationships, and influencing people positively.",
    },
    {
        name: "Start With Why",
        about: "Explains how successful leaders inspire people by communicating their purpose.",
    },
    {
        name: "The Lean Startup",
        about: "Introduces a methodology for building businesses, testing ideas, and learning from customers.",
    },
    {
        name: "Clean Code",
        about: "A software engineering guide to writing readable, maintainable, and professional code.",
    },
    {
        name: "The Pragmatic Programmer",
        about: "Practical advice and techniques for becoming a better and more effective software developer.",
    },
    {
        name: "You Don't Know JS Yet",
        about: "A deep exploration of JavaScript concepts, language behavior, and programming fundamentals.",
    },
    {
        name: "Eloquent JavaScript",
        about: "An introduction to JavaScript programming through practical examples and programming concepts.",
    },
    {
        name: "JavaScript: The Good Parts",
        about: "Explores the useful features and design principles of the JavaScript language.",
    },
    {
        name: "Design Patterns",
        about: "Introduces reusable object-oriented software design patterns and their practical applications.",
    },
    {
        name: "Refactoring",
        about: "Explains how to improve existing code structure while preserving its external behavior.",
    },
    {
        name: "The Clean Coder",
        about: "A guide to professionalism, responsibility, and discipline in software development.",
    },
    {
        name: "Introduction to Algorithms",
        about: "A comprehensive reference covering algorithms, data structures, and computational problem solving.",
    },
    {
        name: "Computer Networking: A Top-Down Approach",
        about: "Explains computer networking concepts from application layers down to network infrastructure.",
    },
    {
        name: "The Hobbit",
        about: "A fantasy adventure following Bilbo Baggins on an unexpected journey through Middle-earth.",
    },
    {
        name: "The Lord of the Rings",
        about: "An epic fantasy story about a dangerous quest to destroy a powerful magical ring.",
    },
    {
        name: "Harry Potter and the Philosopher's Stone",
        about: "A young boy discovers that he is a wizard and begins his education at Hogwarts.",
    },
    {
        name: "The Hunger Games",
        about: "A dystopian adventure about survival, rebellion, and courage in a divided society.",
    },
    {
        name: "The Alchemist",
        about: "A philosophical adventure about following dreams and discovering one's personal purpose.",
    },
    {
        name: "1984",
        about: "A dystopian novel exploring surveillance, political control, and individual freedom.",
    },
    {
        name: "Animal Farm",
        about: "An allegorical novel examining power, corruption, and political manipulation.",
    },
    {
        name: "To Kill a Mockingbird",
        about: "A story about justice, morality, and prejudice through the perspective of a young girl.",
    },
    {
        name: "Pride and Prejudice",
        about: "A classic romance exploring relationships, social expectations, and personal judgment.",
    },
    {
        name: "The Great Gatsby",
        about: "A novel exploring wealth, ambition, love, and the American Dream.",
    },
    {
        name: "The Book Thief",
        about: "A historical novel about a young girl discovering the power of books during wartime.",
    },
    {
        name: "The Kite Runner",
        about: "A moving story about friendship, guilt, redemption, and family relationships.",
    },
    {
        name: "The Fault in Our Stars",
        about: "A romantic novel about two teenagers navigating love, illness, and life's uncertainties.",
    },
    {
        name: "Me Before You",
        about: "A contemporary romance exploring relationships, life choices, and personal transformation.",
    },
    {
        name: "The Silent Patient",
        about: "A psychological thriller about a woman who stops speaking after a mysterious crime.",
    },
    {
        name: "Gone Girl",
        about: "A psychological mystery involving a missing woman and a complicated marriage.",
    },
    {
        name: "The Da Vinci Code",
        about: "A mystery thriller involving historical puzzles, secret societies, and religious symbolism.",
    },
    {
        name: "Sherlock Holmes: The Complete Novels and Stories",
        about: "A collection of detective stories featuring Sherlock Holmes and Dr. Watson.",
    },
    {
        name: "Murder on the Orient Express",
        about: "A detective mystery following Hercule Poirot as he investigates a murder aboard a train.",
    },
    {
        name: "The Girl with the Dragon Tattoo",
        about: "A crime thriller involving investigative journalism and a mysterious family history.",
    },
    {
        name: "Dune",
        about: "An epic science fiction novel set on a desert planet with political and ecological conflicts.",
    },
    {
        name: "The Martian",
        about: "A science fiction survival story about an astronaut stranded alone on Mars.",
    },
    {
        name: "Project Hail Mary",
        about: "A science fiction adventure about a mission to save humanity from an existential threat.",
    },
    {
        name: "Fahrenheit 451",
        about: "A dystopian novel exploring censorship, knowledge, and the importance of independent thought.",
    },
    {
        name: "Brave New World",
        about: "A futuristic society explores the consequences of technology, conditioning, and social control.",
    },
    {
        name: "Sapiens",
        about: "A history of humanity examining how biology, culture, and societies shaped civilization.",
    },
    {
        name: "Homo Deus",
        about: "Explores possible futures for humanity in a world shaped by technology and artificial intelligence.",
    },
    {
        name: "A Brief History of Time",
        about: "Introduces major scientific ideas about the universe, time, black holes, and cosmology.",
    },
    {
        name: "The Selfish Gene",
        about: "Explains evolutionary biology through the perspective of genes and natural selection.",
    },
    {
        name: "Thinking, Fast and Slow",
        about: "Explores two different systems of thinking and how they influence human judgment and decisions.",
    },
    {
        name: "Man's Search for Meaning",
        about: "A reflection on suffering, resilience, and finding meaning in difficult circumstances.",
    },
    {
        name: "The Subtle Art of Not Giving a F*ck",
        about: "A personal development book about priorities, values, and accepting life's challenges.",
    },
    {
        name: "Can't Hurt Me",
        about: "A memoir about mental toughness, overcoming adversity, and personal discipline.",
    },
    {
        name: "The 4-Hour Workweek",
        about: "Discusses lifestyle design, productivity, automation, and building flexible businesses.",
    },
    {
        name: "Zero to One",
        about: "Explores entrepreneurship, innovation, and creating businesses that introduce something new.",
    },
    {
        name: "Good to Great",
        about: "Examines why some companies achieve sustained excellence while others do not.",
    },
    {
        name: "The Intelligent Investor",
        about: "A classic introduction to value investing, financial discipline, and long-term investment principles.",
    },
    {
        name: "Principles",
        about: "A collection of management and life principles focused on decision-making and continuous improvement.",
    },
    {
        name: "The Art of War",
        about: "An ancient strategic text discussing planning, leadership, competition, and conflict.",
    },
    {
        name: "Meditations",
        about: "A collection of Stoic reflections on discipline, virtue, and living a meaningful life.",
    },
    {
        name: "The Republic",
        about: "A philosophical work exploring justice, politics, education, and the ideal society.",
    },
    {
        name: "The Little Prince",
        about: "A philosophical children's story about friendship, love, imagination, and human relationships.",
    },
    {
        name: "Charlotte's Web",
        about: "A children's story about friendship between a pig and a thoughtful spider.",
    },
    {
        name: "Matilda",
        about: "A children's novel about a gifted young girl who discovers her extraordinary abilities.",
    },
    {
        name: "The Very Hungry Caterpillar",
        about: "A children's picture book introducing counting, food, and the transformation of a caterpillar.",
    },
    {
        name: "The Chronicles of Narnia",
        about: "A fantasy adventure series about children discovering a magical world.",
    },
    {
        name: "The Adventures of Tom Sawyer",
        about: "A classic adventure following a young boy growing up along the Mississippi River.",
    },
    {
        name: "Around the World in Eighty Days",
        about: "An adventure novel about an ambitious journey around the world.",
    },
    {
        name: "Treasure Island",
        about: "A classic adventure story involving pirates, treasure, and a dangerous sea voyage.",
    },
    {
        name: "The Old Man and the Sea",
        about: "A short novel about an elderly fisherman, perseverance, and the struggle against nature.",
    },
    {
        name: "The Catcher in the Rye",
        about: "A coming-of-age novel exploring adolescence, identity, and alienation.",
    },
    {
        name: "Little Women",
        about: "A novel following four sisters as they grow, face challenges, and discover their identities.",
    },
    {
        name: "The Midnight Library",
        about: "A novel exploring alternative lives, regrets, choices, and the meaning of happiness.",
    },
    {
        name: "Educated",
        about: "A memoir about education, family, independence, and personal transformation.",
    },
    {
        name: "Becoming",
        about: "A memoir reflecting on personal growth, family, leadership, and life experiences.",
    },
    {
        name: "Outliers",
        about: "Examines the factors that contribute to exceptional success and achievement.",
    },
    {
        name: "Grit",
        about: "Explores how passion and perseverance contribute to long-term achievement.",
    },
    {
        name: "Essentialism",
        about: "A guide to focusing on what matters most and eliminating unnecessary distractions.",
    },
    {
        name: "The Power of Now",
        about: "Explores mindfulness and the importance of living in the present moment.",
    },
    {
        name: "The Four Agreements",
        about: "Introduces four principles for personal freedom, better relationships, and self-awareness.",
    },
    {
        name: "Ikigai",
        about: "Explores Japanese ideas about purpose, longevity, happiness, and meaningful living.",
    },
];

// ==========================================
// 4. Random Helpers
// ==========================================

function getRandomItem<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

function getRandomPrice(): number {
    // Price range: 100 - 1500
    return Math.floor(Math.random() * 1401) + 100;
}

function getRandomRating(): number {
    return Math.floor(Math.random() * 5) + 1;
}

// ==========================================
// 5. Book Cover Image URL
// ==========================================

function getBookImageUrl(bookName: string): string {
    return `https://covers.openlibrary.org/b/title/${encodeURIComponent(
        bookName
    )}-L.jpg?default=false`;
}

// ==========================================
// 6. Fetch First 60 Existing Records
// ==========================================

async function getExistingRecords() {
    console.log("\nFetching existing vendors and authors...");

    const [vendorsResponse, authorsResponse] = await Promise.all([
        databases.listDocuments(
            DATABASE_ID,
            VENDORS_COLLECTION_ID,
            [
                Query.orderAsc("$createdAt"),
                Query.limit(RECORDS_LIMIT),
            ]
        ),

        databases.listDocuments(
            DATABASE_ID,
            AUTHORS_COLLECTION_ID,
            [
                Query.orderAsc("$createdAt"),
                Query.limit(RECORDS_LIMIT),
            ]
        ),
    ]);

    const vendors = vendorsResponse.documents;
    const authors = authorsResponse.documents;

    if (vendors.length < RECORDS_LIMIT) {
        throw new Error(
            `Expected at least 60 vendors, but found ${vendors.length}.`
        );
    }

    if (authors.length < RECORDS_LIMIT) {
        throw new Error(
            `Expected at least 60 authors, but found ${authors.length}.`
        );
    }

    console.log(`Fetched vendors: ${vendors.length}/60`);
    console.log(`Fetched authors: ${authors.length}/60`);

    return {
        vendors,
        authors,
    };
}

// ==========================================
// 7. Create Category Books
// ==========================================

async function createCategoryBooks(): Promise<string[]> {
    const categoryIds: string[] = [];

    console.log("\nCreating 60 book categories...\n");

    for (const [index, name] of categoryBooks.entries()) {
        const category = await databases.createDocument(
            DATABASE_ID,
            CATEGORY_BOOKS_COLLECTION_ID,
            ID.unique(),
            {
                name,
            }
        );

        categoryIds.push(category.$id);

        console.log(
            `[${index + 1}/60] Category created: ${name}`
        );
    }

    return categoryIds;
}

// ==========================================
// 8. Create Books
// ==========================================

async function createBooks(
    categoryIds: string[],
    vendors: any[],
    authors: any[]
): Promise<void> {
    console.log("\nCreating 80 books...\n");

    let bookCount = 0;

    for (const [index, book] of books.entries()) {
        // Distribute books across the 60 categories.
        const categoryId = categoryIds[index % categoryIds.length];

        // Select an existing vendor from the first 60.
        const vendor = getRandomItem(vendors);

        // Select an existing author from the first 60.
        const author = getRandomItem(authors);

        await databases.createDocument(
            DATABASE_ID,
            BOOKS_COLLECTION_ID,
            ID.unique(),
            {
                about: book.about,
                author_id: author.$id,
                category_book_id: categoryId,
                image_url: getBookImageUrl(book.name),
                name: book.name,
                price: getRandomPrice(),
                rating: getRandomRating(),
                vendor_id: vendor.$id,
                discount: Math.floor(Math.random() * 101)
            }
        );

        bookCount++;

        console.log(
            `[${bookCount}/80] Book created: ${book.name}`
        );
    }

    console.log(`\nBooks created: ${bookCount}/80`);
}

// ==========================================
// 9. Main Seed Function
// ==========================================

async function seed() {
    let categoryCount = 0;

    try {
        console.log("\n================================");
        console.log("Starting Books Seeding");
        console.log("================================");

        // Step 1: Create 60 categories.
        const categoryIds = await createCategoryBooks();

        categoryCount = categoryIds.length;

        console.log(
            `\nSuccessfully created ${categoryCount} categories.`
        );

        // Step 2: Fetch existing vendors and authors.
        const { vendors, authors } = await getExistingRecords();

        // Step 3: Create 80 books using existing relationships.
        await createBooks(categoryIds, vendors, authors);

        console.log("\n================================");
        console.log("SEEDING COMPLETED SUCCESSFULLY!");
        console.log("================================");

        console.log(`Category Books: ${categoryCount}/60`);
        console.log("Vendors fetched: 60/60");
        console.log("Authors fetched: 60/60");
        console.log(`Books created: ${books.length}/80`);

        console.log(
            `Total new documents: ${categoryCount + books.length}`
        );
    } catch (error) {
        console.error("\nSeeding failed:", error);

        console.log("\nProgress before failure:");
        console.log(`Categories created: ${categoryCount}/60`);
        console.log("Check the console for the last successfully created book.");
    }
}

// ==========================================
// 10. Execute
// ==========================================

if (books.length !== BOOKS_LIMIT) {
    throw new Error(
        `Expected ${BOOKS_LIMIT} books, but seed data contains ${books.length}.`
    );
}

if (categoryBooks.length !== 60) {
    throw new Error(
        `Expected 60 categories, but found ${categoryBooks.length}.`
    );
}

seed();
