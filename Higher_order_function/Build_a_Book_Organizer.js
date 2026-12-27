const books=[{

    title: "The Alchemist",

    authorName: "Paulo Coelho",

    releaseYear: 1930

  },

  {

    title: "Atomic Habits",

    authorName: "James Clear",

    releaseYear: 1960

  },

  {

    title: "Zero to Sold",

    authorName: "Arvid Kahl",

    releaseYear: 2000

  }];
function sortByYear(book1,book2){
  let sortResult=book1.releaseYear-book2.releaseYear
  if(sortResult>0){
    return 1
  }else if(sortResult<0){
    return -1;
  }else if(sortResult===0){
    return 0
  }
   
}
let filteredBooks=books.filter((book)=>book.releaseYear <= 1950)
filteredBooks.sort(sortByYear)