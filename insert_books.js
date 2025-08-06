
test> use plp_bookstore
switched to db plp_bookstore
plp_bookstore> db.createCollection("books")
{ ok: 1 }
plp_bookstore> db.books.insertMany([
...   {
...     title: "The Alchemist",
...     author: "Paulo Coelho",
...     genre: "Fiction",
...     published_year: 1988,
...     price: 15.99,
...     in_stock: true,
...     pages: 208,
...     publisher: "HarperOne"
...   },
...   {
...     title: "Clean Code",
...     author: "Robert C. Martin",
...     genre: "Programming",
...     published_year: 2008,
...     price: 29.99,
...     in_stock: true,
...     pages: 464,
...     publisher: "Prentice Hall"
...   },
...   {
...     title: "Atomic Habits",
...     author: "James Clear",
...     genre: "Self-Help",
...     published_year: 2018,
...     price: 19.99,
...     in_stock: false,
...     pages: 320,
...     publisher: "Avery"
...   },
...   {
...     title: "1984",
...     author: "George Orwell",
...     genre: "Dystopian",
...     published_year: 1949,
...     price: 12.5,
...     in_stock: true,
...     pages: 328,
...     publisher: "Secker & Warburg"
...   },
...   {
...     title: "To Kill a Mockingbird",
...     author: "Harper Lee",
...     genre: "Fiction",
...     published_year: 1960,
...     price: 14.99,
...     in_stock: true,
...     pages: 281,
...     publisher: "J.B. Lippincott & Co."
...   },
...   {
...     title: "The Pragmatic Programmer",
...     author: "Andy Hunt",
...     genre: "Programming",
...     published_year: 1999,
...     price: 32.0,
...     in_stock: false,
...     pages: 352,
...     publisher: "Addison-Wesley"
...   },
...   {
...     title: "The Hobbit",
...     author: "J.R.R. Tolkien",
...     genre: "Fantasy",
...     published_year: 1937,
...     price: 10.99,
...     in_stock: true,
...     pages: 310,
...     publisher: "George Allen & Unwin"
...   },
...   {
...     title: "Sapiens",
...     author: "Yuval Noah Harari",
...     genre: "History",
...     published_year: 2011,
...     price: 22.5,
...     in_stock: true,
...     pages: 443,
...     publisher: "Harvill Secker"
...   },
...   {
...     title: "Thinking, Fast and Slow",
...     author: "Daniel Kahneman",
...     genre: "Psychology",
...     published_year: 2011,
...     price: 18.0,
...     in_stock: false,
...     pages: 499,
...     publisher: "Farrar, Straus and Giroux"
...   },
...   {
...     title: "The Great Gatsby",
...     author: "F. Scott Fitzgerald",
...     genre: "Classic",
...     published_year: 1925,
...     price: 11.0,
...     in_stock: true,
...     pages: 180,
...     publisher: "Charles Scribner's Sons"
...   }
... ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('68936c703da3b057b1eec4a9'),
    '1': ObjectId('68936c703da3b057b1eec4aa'),
    '2': ObjectId('68936c703da3b057b1eec4ab'),
    '3': ObjectId('68936c703da3b057b1eec4ac'),
    '4': ObjectId('68936c703da3b057b1eec4ad'),
    '5': ObjectId('68936c703da3b057b1eec4ae'),
    '6': ObjectId('68936c703da3b057b1eec4af'),
    '7': ObjectId('68936c703da3b057b1eec4b0'),
    '8': ObjectId('68936c703da3b057b1eec4b1'),
    '9': ObjectId('68936c703da3b057b1eec4b2')
  }
}
plp_bookstore> db.books.find({ genre: "Science Fiction" })
plp_bookstore> db.books.find({ genre: "Fantasy" })
[
  {
    _id: ObjectId('68936c703da3b057b1eec4af'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    published_year: 1937,
    price: 10.99,
    in_stock: true,
    pages: 310,
    publisher: 'George Allen & Unwin'
  }
]
plp_bookstore> db.books.find({ published_year: { $gt: 2015 } })
[
  {
    _id: ObjectId('68936c703da3b057b1eec4ab'),
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    published_year: 2018,
    price: 19.99,
    in_stock: false,
    pages: 320,
    publisher: 'Avery'
  }
]
plp_bookstore> db.books.find({ author: "John Smith" })

plp_bookstore> db.books.find({ author: "Alice Walker" })

plp_bookstore> db.books.updateOne(
...   { title: "The Time Machine" },
...   { $set: { price: 15.99 } }
... )
db.books.updateOne(
  { title: "The Time Machine" },
  { $set: { price: 15.99 } }
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
plp_bookstore> db.books.updateOne(
...   { title: "The Time Machine" },
...   { $set: { price: 15.99 } }
... )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
plp_bookstore> db.books.deleteOne({ title: "The Forgotten Realm" })
{ acknowledged: true, deletedCount: 0 }
plp_bookstore> db.books.find({
...   in_stock: true,
...   published_year: { $gt: 2010 }
... })
[
  {
    _id: ObjectId('68936c703da3b057b1eec4b0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History',
    published_year: 2011,
    price: 22.5,
    in_stock: true,
    pages: 443,
    publisher: 'Harvill Secker'
  }
]
plp_bookstore> db.books.find(
...   {},
...   { title: 1, author: 1, price: 1, _id: 0 }
... )
[
  { title: 'The Alchemist', author: 'Paulo Coelho', price: 15.99 },
  { title: 'Clean Code', author: 'Robert C. Martin', price: 29.99 },
  { title: 'Atomic Habits', author: 'James Clear', price: 19.99 },
  { title: '1984', author: 'George Orwell', price: 12.5 },
  {
plp_bookstore>
    author: 'Harper Lee',
    price: 14.99
  },
  { title: 'The Pragmatic Programmer', author: 'Andy Hunt', price: 32 },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 10.99 },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: 22.5 },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    price: 18
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 11
  }
]
plp_bookstore> db.books.find().sort({ price: 1 })
[
  {
    _id: ObjectId('68936c703da3b057b1eec4af'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    published_year: 1937,
    price: 10.99,
    in_stock: true,
    pages: 310,
    publisher: 'George Allen & Unwin'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b2'),
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    published_year: 1925,
    price: 11,
    in_stock: true,
    pages: 180,
    publisher: "Charles Scribner's Sons"
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ac'),
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    published_year: 1949,
    price: 12.5,
    in_stock: true,
    pages: 328,
    publisher: 'Secker & Warburg'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ad'),
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    published_year: 1960,
    price: 14.99,
    in_stock: true,
    pages: 281,
    publisher: 'J.B. Lippincott & Co.'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4a9'),
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    published_year: 1988,
    price: 15.99,
    in_stock: true,
    pages: 208,
    publisher: 'HarperOne'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b1'),
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Psychology',
    published_year: 2011,
    price: 18,
    in_stock: false,
    pages: 499,
    publisher: 'Farrar, Straus and Giroux'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ab'),
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    published_year: 2018,
    price: 19.99,
    in_stock: false,
    pages: 320,
    publisher: 'Avery'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History',
    published_year: 2011,
    price: 22.5,
    in_stock: true,
    pages: 443,
    publisher: 'Harvill Secker'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4aa'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Programming',
    published_year: 2008,
    price: 29.99,
    in_stock: true,
    pages: 464,
    publisher: 'Prentice Hall'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ae'),
    title: 'The Pragmatic Programmer',
    author: 'Andy Hunt',
    genre: 'Programming',
    published_year: 1999,
    price: 32,
    in_stock: false,
    pages: 352,
    publisher: 'Addison-Wesley'
  }
]
plp_bookstore> db.books.find().sort({ price: -1 })
[
  {
    _id: ObjectId('68936c703da3b057b1eec4ae'),
    title: 'The Pragmatic Programmer',
    author: 'Andy Hunt',
    genre: 'Programming',
    published_year: 1999,
    price: 32,
    in_stock: false,
    pages: 352,
    publisher: 'Addison-Wesley'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4aa'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Programming',
    published_year: 2008,
    price: 29.99,
    in_stock: true,
    pages: 464,
    publisher: 'Prentice Hall'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History',
    published_year: 2011,
    price: 22.5,
    in_stock: true,
    pages: 443,
    publisher: 'Harvill Secker'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ab'),
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    published_year: 2018,
    price: 19.99,
    in_stock: false,
    pages: 320,
    publisher: 'Avery'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b1'),
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Psychology',
    published_year: 2011,
    price: 18,
    in_stock: false,
    pages: 499,
    publisher: 'Farrar, Straus and Giroux'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4a9'),
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    published_year: 1988,
    price: 15.99,
    in_stock: true,
    pages: 208,
    publisher: 'HarperOne'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ad'),
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    published_year: 1960,
    price: 14.99,
    in_stock: true,
    pages: 281,
    publisher: 'J.B. Lippincott & Co.'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ac'),
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    published_year: 1949,
    price: 12.5,
    in_stock: true,
    pages: 328,
    publisher: 'Secker & Warburg'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b2'),
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    published_year: 1925,
    price: 11,
    in_stock: true,
    pages: 180,
    publisher: "Charles Scribner's Sons"
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4af'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    published_year: 1937,
    price: 10.99,
    in_stock: true,
    pages: 310,
    publisher: 'George Allen & Unwin'
  }
]
plp_bookstore> db.books.find().limit(5)
[
  {
    _id: ObjectId('68936c703da3b057b1eec4a9'),
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    published_year: 1988,
    price: 15.99,
    in_stock: true,
    pages: 208,
    publisher: 'HarperOne'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4aa'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Programming',
    published_year: 2008,
    price: 29.99,
    in_stock: true,
    pages: 464,
    publisher: 'Prentice Hall'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ab'),
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    published_year: 2018,
    price: 19.99,
    in_stock: false,
    pages: 320,
    publisher: 'Avery'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ac'),
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    published_year: 1949,
    price: 12.5,
    in_stock: true,
    pages: 328,
    publisher: 'Secker & Warburg'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4ad'),
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    published_year: 1960,
    price: 14.99,
    in_stock: true,
    pages: 281,
    publisher: 'J.B. Lippincott & Co.'
  }
]
plp_bookstore> db.books.find().skip(5).limit(5)
[
  {
    _id: ObjectId('68936c703da3b057b1eec4ae'),
    title: 'The Pragmatic Programmer',
    author: 'Andy Hunt',
    genre: 'Programming',
    published_year: 1999,
    price: 32,
    in_stock: false,
    pages: 352,
    publisher: 'Addison-Wesley'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4af'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    published_year: 1937,
    price: 10.99,
    in_stock: true,
    pages: 310,
    publisher: 'George Allen & Unwin'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History',
    published_year: 2011,
    price: 22.5,
    in_stock: true,
    pages: 443,
    publisher: 'Harvill Secker'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b1'),
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Psychology',
    published_year: 2011,
    price: 18,
    in_stock: false,
    pages: 499,
    publisher: 'Farrar, Straus and Giroux'
  },
  {
    _id: ObjectId('68936c703da3b057b1eec4b2'),
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    published_year: 1925,
    price: 11,
    in_stock: true,
    pages: 180,
    publisher: "Charles Scribner's Sons"
  }
]
plp_bookstore> db.books.aggregate([
...   {
...     $group: {
...       _id: "$genre",
...       averagePrice: { $avg: "$price" }
...     }
...   }
... ])
[
  { _id: 'Fiction', averagePrice: 15.49 },
  { _id: 'Programming', averagePrice: 30.994999999999997 },
  { _id: 'Self-Help', averagePrice: 19.99 },
  { _id: 'Fantasy', averagePrice: 10.99 },
  { _id: 'Psychology', averagePrice: 18 },
  { _id: 'Classic', averagePrice: 11 },
  { _id: 'Dystopian', averagePrice: 12.5 },
  { _id: 'History', averagePrice: 22.5 }
]
plp_bookstore> db.books.aggregate([
...   {
...     $group: {
...       _id: "$author",
...       totalBooks: { $sum: 1 }
...     }
...   },
...   { $sort: { totalBooks: -1 } },
...   { $limit: 1 }
... ])
[ { _id: 'Paulo Coelho', totalBooks: 1 } ]
plp_bookstore> db.books.aggregate([
...   {
...     $group: {
...       _id: "$author",
...       totalBooks: { $sum: 1 }
...     }
...   },
...   { $sort: { totalBooks: -1 } },
...   { $limit: 1 }
... ])
db.books.aggregate([
  {
    $group: {
      _id: "$author",
[ { _id: 'Daniel Kahneman', totalBooks: 1 } ]
plp_bookstore> db.books.aggregate([
...   {
...     $group: {
...       totalBooks: { $sum: 1 }
...     }
...   },
...   { $sort: { totalBooks: -1 } },
...   { $limit: 1 }
... ])
MongoServerError[Location15955]: a group specification must include an _id
plp_bookstore>

plp_bookstore> db.books.aggregate([
...   {
...     $project: {
...       decade: {
...         $concat: [
...           { $toString: { $multiply: [{ $floor: { $divide: ["$published_year", 10] } }, 10] } },
...           "s"
...         ]
...       }
...     }
...   },
...   {
...     $group: {
...       _id: "$decade",
...       totalBooks: { $sum: 1 }
...     }
...   },
...   { $sort: { _id: 1 } }
... ])
[
  { _id: '1920s', totalBooks: 1 },
  { _id: '1930s', totalBooks: 1 },
  { _id: '1940s', totalBooks: 1 },
  { _id: '1960s', totalBooks: 1 },
  { _id: '1980s', totalBooks: 1 },
  { _id: '1990s', totalBooks: 1 },
  { _id: '2000s', totalBooks: 1 },
  { _id: '2010s', totalBooks: 3 }
]
plp_bookstore> db.books.createIndex({ title: 1 })
db.books.createIndex({ title: 1 })
title_1
plp_bookstore> db.books.createIndex({ title: 1 })
title_1
plp_bookstore> db.books.find({ title: "Book Title 1" }).explain("executionStats")
{uthor_1_published_year_-1
  explainVersion: '1',
  queryPlanner: {
    namespace: 'plp_bookstore.books',
    parsedQuery: { title: { '$eq': 'Book Title 1' } },
    indexFilterSet: false,
    queryHash: '79F2D0D9',
    planCacheShapeHash: '79F2D0D9',
    planCacheKey: 'E03CA69C',
    optimizationTimeMillis: 24,
    maxIndexedOrSolutionsReached: false,
    maxIndexedAndSolutionsReached: false,
    maxScansToExplodeReached: false,
    prunedSimilarIndexes: false,
    winningPlan: {
      isCached: false,
      stage: 'FETCH',
      inputStage: {
        stage: 'IXSCAN',
        keyPattern: { title: 1 },
        indexName: 'title_1',
        isMultiKey: false,
        multiKeyPaths: { title: [] },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: { title: [ '["Book Title 1", "Book Title 1"]' ] }
      }
    },
    rejectedPlans: []
  },
  executionStats: {
    executionSuccess: true,
    nReturned: 0,
    executionTimeMillis: 44,
    totalKeysExamined: 0,
    totalDocsExamined: 0,
    executionStages: {
      isCached: false,
      stage: 'FETCH',
      nReturned: 0,
      executionTimeMillisEstimate: 0,
      works: 1,
      advanced: 0,
      needTime: 0,
      needYield: 0,
      saveState: 0,
      restoreState: 0,
      isEOF: 1,
      docsExamined: 0,
      alreadyHasObj: 0,
      inputStage: {
        stage: 'IXSCAN',
        nReturned: 0,
        executionTimeMillisEstimate: 0,
        works: 1,
        advanced: 0,
        needTime: 0,
        needYield: 0,
        saveState: 0,
        restoreState: 0,
        isEOF: 1,
        keyPattern: { title: 1 },
        indexName: 'title_1',
        isMultiKey: false,
        multiKeyPaths: { title: [] },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: { title: [ '["Book Title 1", "Book Title 1"]' ] },
        keysExamined: 0,
        seeks: 1,
        dupsTested: 0,
        dupsDropped: 0
      }
    }
  },
  queryShapeHash: 'B6C1D6F79AAA979584A9BA83C2F8D87C839BED87CAE10CD5F0AE5B89BCE86C6B',
  command: {
    find: 'books',
    filter: { title: 'Book Title 1' },
    '$db': 'plp_bookstore'
  },
  serverInfo: {
    host: 'HoneyPot',
    port: 27017,
    version: '8.0.10',
    gitVersion: '9d03076bb2d5147d5b6fe381c7118b0b0478b682'
  },
  serverParameters: {
    internalQueryFacetBufferSizeBytes: 104857600,
    internalQueryFacetMaxOutputDocSizeBytes: 104857600,
    internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
    internalDocumentSourceGroupMaxMemoryBytes: 104857600,
    internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
    internalQueryProhibitBlockingMergeOnMongoS: 0,
    internalQueryMaxAddToSetBytes: 104857600,
    internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
    internalQueryFrameworkControl: 'trySbeRestricted',
    internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
  },
  ok: 1
}
plp_bookstore>