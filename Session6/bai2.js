let price = [100, 200, 300, 400];
console.log(`Giá tiền`);

for (const element of price) {
    console.log(element);
    
}
console.log(`Vị trí index`);
for (const key in price) {
    console.log(key);
}
let sums = 0;
for (let index = 0; index < price.length; index++) {
   if(i%2==0){
    sums+=price[i];
   }
}
console.log(`${sums}`);
