function getAverage(marks){
    let a=marks.length;
     let sum=0;
    for(let i=0;i<marks.length;i++){
        sum+=marks[i];
    }
    return sum/a;
}
function getHighest(marks){
    let high=-Infinity;
    for(let i=0;i<marks.length;i++){
        if(high<marks[i])high=marks[i];
    }
    return high;
}
module.exports= {getAverage,getHighest};