const stationery=[
  {
    "id": 1,
    "name": "A4 Ruled Notebook (200 sheets)",
    "brand": "Camlin",
    "category": "Notebook",
    "price": 120,
    "stock": 150,
    "color": "Blue",
    "size": "A4"
  },
  {
    "id": 2,
    "name": "Gel Pen Pack (10 pcs, 0.5mm)",
    "brand": "Pilot",
    "category": "Pen",
    "price": 250,
    "stock": 80,
    "color": "Black",
    "size": "0.5mm"
  },
  {
    "id": 3,
    "name": "Sticky Notes Set (6 pads)",
    "brand": "3M",
    "category": "Sticky Notes",
    "price": 180,
    "stock": 200,
    "color": "Multi",
    "size": "76x76mm"
  },
  {
    "id": 4,
    "name": "A3 Drawing File",
    "brand": "Maped",
    "category": "File",
    "price": 210,
    "stock": 60,
    "color": "Grey",
    "size": "A3"
  },
  {
    "id": 5,
    "name": "Mechanical Pencil (0.7mm)",
    "brand": "Staedtler",
    "category": "Pencil",
    "price": 145,
    "stock": 95,
    "color": "Silver",
    "size": "0.7mm"
  },
  {
    "id": 6,
    "name": "Highlighter Set (4 colors)",
    "brand": "BIC",
    "category": "Highlighter",
    "price": 190,
    "stock": 120,
    "color": "Multi",
    "size": "Standard"
  },
  {
    "id": 7,
    "name": "Spiral Journal (192 pages)",
    "brand": "Moleskine",
    "category": "Notebook",
    "price": 1250,
    "stock": 35,
    "color": "Black",
    "size": "A5"
  },
  {
    "id": 8,
    "name": "Ruler Set (30cm, 20cm, 15cm)",
    "brand": "Maped",
    "category": "Ruler",
    "price": 85,
    "stock": 300,
    "color": "Transparent",
    "size": "30cm"
  },
  {
    "id": 9,
    "name": "Eraser (Kneadable)",
    "brand": "Faber-Castell",
    "category": "Eraser",
    "price": 45,
    "stock": 500,
    "color": "White",
    "size": "Standard"
  },
  {
    "id": 10,
    "name": "Desk Organizer (Acrylic)",
    "brand": "Ikea",
    "category": "Organizer",
    "price": 349,
    "stock": 40,
    "color": "Clear",
    "size": "20x12x10cm"
  }
]   
const getstationery= (req,res)=>{
   res.json(stationery);
 }
 const getstationerybyid=(req,res,next)=>{
    const err=new Error("id not found");
    err.status=404;
    const id=Number(req.params.id);
    const result=stationery.find(x=>x.id===id);
    if(!result)return next(err);
        res.json(result);

}
module.exports={getstationery,getstationerybyid};
