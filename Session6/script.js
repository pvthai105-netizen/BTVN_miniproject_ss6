let nameStudent = "Quý, Nam, Lan, Hùng, Nam";
let students = nameStudent.split(", ");
console.log(students);
let  reverseName = nameStudent.split(", ").reverse();
console.log(reverseName);
let indextName = students.includes("Lan");
if(indextName === true){
    console.log(`Tên Lan tồn tại trong mảng`);
}else{
    console.log(`Tên Lan không tồn tại trong mảng`);
}
let searchName = students.indexOf("Nam");
if(searchName){
    console.log(`Nam nằm ở vị trí ${searchName}`);
}else{
    console.log(`Không tìm thấy tên Nam`);
}