   const products = ["Laptop", "Mobile", "Watch", "Headphones", "Camera"];

for(let i = 0; i < products.length; i++) {
    console.log(products[i]);
}

const employees = ["Anil", "Ravi", "Kiran", "Raj"];

for(let i = 0; i < employees.length; i++) {
    console.log(`Email sent to ${employees[i]}`);
}

for(let i = 1; i <= 5; i++) {
    console.log(i);
}

let count = 1;

while(count <= 5) {
    console.log(count);
    count++;
}

let num = 1;

do {
    console.log(num);
    num++;
} while(num <= 5);

const skills = ["Java", "JavaScript", "React"];

for(let skill of skills) {
    console.log(skill);
}