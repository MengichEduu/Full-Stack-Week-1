// --- TASK 2: Basic CRUD Operations ---

// 1. Find all books in a specific genre (e.g. "Fantasy")
db.books.find({ genre: "Fantasy" });

// 2. Find books published after a certain year (e.g. after 2015)
db.books.find({ published_year: { $gt: 2015 } });

// 3. Find books by a specific author (e.g. "Alice Walker")
db.books.find({ author: "Alice Walker" });

// 4. Update the price of a specific book (e.g. "The Time Machine")
db.books.updateOne(
  { title: "The Time Machine" },
  { $set: { price: 15.99 } }
);

// 5. Delete a book by its title (e.g. "The Forgotten Realm")
db.books.deleteOne({ title: "The Forgotten Realm" });

// --- TASK 3: Advanced Queries ---

// 1. Find books that are in stock and published after 2010
db.books.find({
  in_stock: true,
  published_year: { $gt: 2010 }
});

// 2. Projection: show only title, author, price (excluding _id)
db.books.find(
  {},
  { title: 1, author: 1, price: 1, _id: 0 }
);

// 3. Sorting by price
db.books.find().sort({ price: 1 });  // ascending
db.books.find().sort({ price: -1 }); // descending

// 4. Pagination: 5 books per page
db.books.find().limit(5);            // page 1
db.books.find().skip(5).limit(5);    // page 2

// --- TASK 4: Aggregation Pipeline ---

// Average price of books by genre
db.books.aggregate([
  {
    $group: {
      _id: "$genre",
      averagePrice: { $avg: "$price" }
    }
  }
]);

// Author with the most books
db.books.aggregate([
  {
    $group: {
      _id: "$author",
      totalBooks: { $sum: 1 }
    }
  },
  { $sort: { totalBooks: -1 } },
  { $limit: 1 }
]);

// Books grouped by publication decade and count
db.books.aggregate([
  {
    $project: {
      decade: {
        $concat: [
          { $toString: { $multiply: [{ $floor: { $divide: ["$published_year", 10] } }, 10] } },
          "s"
        ]
      }
    }
  },
  {
    $group: {
      _id: "$decade",
      totalBooks: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]);

// --- TASK 5: Indexing ---

// Create index on title
db.books.createIndex({ title: 1 });

// Create compound index on author and published_year (desc)
db.books.createIndex({ author: 1, published_year: -1 });

// --- Explain plan to demonstrate index usage ---

db.books.find({ title: "Book Title 1" }).explain("executionStats");
