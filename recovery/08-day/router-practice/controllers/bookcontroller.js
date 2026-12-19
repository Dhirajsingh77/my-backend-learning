const books=[
  {
    "id": 1,
    "title": "The Silent River",
    "author": "Arjun Mehta",
    "genre": "Fiction",
    "year": 2019,
    "pages": 320,
    "price": 450,
    "rating": 4.2,
    "isbn": "978-1-4028-9462-6"
  },
  {
    "id": 2,
    "title": "Circles of Dust",
    "author": "Priya Sharma",
    "genre": "Literary Fiction",
    "year": 2021,
    "pages": 275,
    "price": 399,
    "rating": 3.8,
    "isbn": "978-0-1431-2874-2"
  },
  {
    "id": 3,
    "title": "The Last Monsoon",
    "author": "Rahul Verma",
    "genre": "Historical Fiction",
    "year": 2017,
    "pages": 410,
    "price": 550,
    "rating": 4.5,
    "isbn": "978-9-3525-1234-5"
  },
  {
    "id": 4,
    "title": "Paper Lanterns",
    "author": "Ananya Iyer",
    "genre": "Romance",
    "year": 2022,
    "pages": 290,
    "price": 375,
    "rating": 4.0,
    "isbn": "978-1-5032-0987-1"
  },
  {
    "id": 5,
    "title": "The Cartographer's Daughter",
    "author": "Vikram Singh",
    "genre": "Adventure",
    "year": 2020,
    "pages": 350,
    "price": 425,
    "rating": 4.3,
    "isbn": "978-0-3167-2876-3"
  },
  {
    "id": 6,
    "title": "Beneath the Banyan",
    "author": "Kavita Reddy",
    "genre": "Mystery",
    "year": 2023,
    "pages": 380,
    "price": 499,
    "rating": 4.7,
    "isbn": "978-9-3543-5678-9"
  },
  {
    "id": 7,
    "title": "A Thread of Gold",
    "author": "Dev Patel",
    "genre": "Literary Fiction",
    "year": 2018,
    "pages": 310,
    "price": 410,
    "rating": 3.9,
    "isbn": "978-1-4028-9463-3"
  },
  {
    "id": 8,
    "title": "The Glass Orchard",
    "author": "Meera Nair",
    "genre": "Fantasy",
    "year": 2024,
    "pages": 450,
    "price": 599,
    "rating": 4.6,
    "isbn": "978-0-7564-1234-8"
  }
]   
const getbook=(req,res)=>{
    res.json(books);
}
const getbookbyid=(req,res,next)=>{
    const err=new Error("id not found");
    err.status=404;
    const id=Number(req.params.id);
    const result=books.find(x=>x.id===id);
    if(!result)return next(err);
    res.json(result);
}
module.exports={getbook,getbookbyid};