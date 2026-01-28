const books = [
  {
    title: "Le Petit Prince",
    authorName: "Antoine de Saint-Exupéry",
    releaseYear: 1943
  },
  {
    title: "1984",
    authorName: "George Orwell",
    releaseYear: 1949
  },
  {
    title: "L'Étranger",
    authorName: "Albert Camus",
    releaseYear: 1942
  },
   {
    title: "Le Petit Prince",
    authorName: "Antoine de Saint-Exupéry",
    releaseYear: 1943
  },
  {
    title: "1984",
    authorName: "George Orwell",
    releaseYear: 1949
  },
  {
    title: "Harry Potter",
    authorName: "J.K. Rowling",
    releaseYear: 1997
  },
  {
    title: "To Kill a Mockingbird",
    authorName: "Harper Lee",
    releaseYear: 1960
  },
  {
    title: "The Great Gatsby",
    authorName: "F. Scott Fitzgerald",
    releaseYear: 1925
  }
];

function sortByYear(book1,book2){
    if(book1.releaseYear < book2.releaseYear){
        return -1;
    }
    else if(book1.releaseYear > book2.releaseYear){
        return 1;
    }
    else if(book1.releaseYear === book2.releaseYear){
        return 0;
    }
}


let filteredBooks = books.filter(book => Number(book.releaseYear) <= 1950);