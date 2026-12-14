# Persistent JSON Storage — My Mistakes


```javascript
const fs=require("fs/promises");
const path=require("path")
        const p = path.join(__dirname,"data","books.json");
async function getBooks(){
    try{
        let data=await fs.readFile(p,"utf8");
        data=JSON.parse(data);
        return data;
    }
    catch(err){
        console.error(err);
    }
}
async function saveBooks(books){
    try{
        
        await fs.writeFile(p,JSON.stringify(books));


    }
    catch(err){
        console.error(err);
    }
}

async function addBook(title,price){
    try{
        let old=await getBooks();
        let id=0;
        for(let i=0;i<old.length;i++){
            if(old[i].id>id)id=old[i].id;
        }
        id=id+1;
        const new1={"id":id,"title":title,"price":price};
        old.push(new1)
        await saveBooks(old);

    }
    catch(err){
        throw err;
    }
}





async function main() {
    await addBook("MongoDB Basics", 500);
    console.log(await getBooks());
}

main();
```

## 1. Missing await

Wrong:
```js
const data = fs.readFile(p, "utf8");
const old = getBooks();
```

Correct:
```js
const data = await fs.readFile(p, "utf8");
const old = await getBooks();
```

Rule: Every async function returns a Promise.
Use await when the resolved value is required.

## 2. Variable Scope

Mistake: Declared the file path inside getBooks()
and tried to access it inside saveBooks().

Rule: Declare shared variables outside functions.

## 3. Function Parameters

Wrong:
```js
async function saveBooks(books) {
    await fs.writeFile(p, JSON.stringify(old));
}
```

Correct:
```js
async function saveBooks(books) {
    await fs.writeFile(p, JSON.stringify(books));
}
```

Rule: Track which variable the function receives.

## 4. Unnecessary Operations

Mistake: Reading the file again inside saveBooks().

Rule: If the updated array is already provided,
directly save that array.

## 5. Array Indexing

Wrong: i.id
Correct: old[i].id

Rule:
i          -> index
old[i]     -> object
old[i].id  -> object property

## 6. ID Generation

Wrong:
```js
if (old[i].id > id)
    id = old[i].id + 1;
```

Correct:
```js
let id = 0;

for (let i = 0; i < old.length; i++) {
    if (old[i].id > id)
        id = old[i].id;
}

id = id + 1;
```

Rule: Find the maximum first, then increment.

## 7. Waiting for File Operations

Wrong:
```js
saveBooks(old);
```

Correct:
```js
await saveBooks(old);
```

Rule: Wait for the write to finish before reading
the file again or reporting success.

## 8. Error Handling

Mistake: Empty catch blocks or logging errors
without propagating them.

Rule: Never silently swallow errors.
Let utility errors propagate to the caller.

## My Pre-Execution Checklist

- Did I await asynchronous operations?
- Are all variables declared and accessible?
- Am I using the correct function parameters?
- Do I know the data type of every variable?
- Am I accessing array elements correctly?
- Have I handled errors properly?
- Have I waited for the file write to finish?
