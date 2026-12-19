const EventEmitter=require("events");
const emitter=new EventEmitter();
emitter.on("register",(username,email)=>{
    console.log(`welcome ${username}`);
});
emitter.on("register",(username,email)=>{
    console.log(`confirmation email was sent on ${email}`);
});
emitter.on("register",(username,email)=>{
    console.log(`registration  recorded for ${username}`);
});
emitter.once("firstLogin",()=>{
    console.log("first login detected");
});

emitter.emit("register","Dhiraj","dk523927@gmail.com");
emitter.emit("register","anish","anish523927@gmail.com");
emitter.emit("firstLogin");
emitter.emit("firstLogin");
