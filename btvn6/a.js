const products = [
    {
        id: 1,
        name: "Laptop",
        price: 2000,
        category: "electronics",
        amount: 20
    },
    {
        id: 2,
        name: "Phone",
        price: 1000,
        category: "electronics",
        amount: 2
    },
    {
        id: 3,
        name: "Book",
        price: 20,
        category: "book",
        amount: 10
    },
    {
        id: 4,
        name: "Keyboard",
        price: 100,
        category: "electronics",
        amount: 0
    },
    {
        id: 5,
        name: "Mouse",
        price: 50,
        category: "accessory",
        amount: 15
    }
];

console.log("=====DANH SÁCH SẢN PHẨM=====")

for (const element of products) {
    console.log(`ID: ${element.id} | ${element.name} | ${element.price} | ${element.category} | Số lượng: ${element.amount}`)
}

console.log("=====SẢN PHẨM CÒN HÀNG=====")

for (const element of products) {
    if(element.amount > 0) {
        console.log(element.name)
    }
}

console.log("=====SẢN PHẨM HẾT HÀNG=====")

for (const element of products) {
    if(element.amount === 0) {
        console.log(element.name)
    }
}

console.log("=====THỐNG KÊ=====")
let count_products = 0
let total_price = 0


for (const element of products) {
    count_products += element.amount
    total_price += element.amount * element.price
}

console.log(`Tổng số lượng: ${count_products}`)
console.log(`Tổng giá trị kho: ${total_price}`)
console.log(`Giá trung bình: ${total_price / count_products}`)

console.log("=====SẢN PHẨM ĐẮT NHẤT=====")

let max_element = 0, save_element;

for (const element of products) {
    if(element.price > max_element) {
        save_element = element
        max_element = element.price
    }
}

console.log(`${save_element.name} - $${max_element}`)

console.log("=====SẢN PHẨM CÓ SỐ LƯỢNG LỚN NHẤT=====")

for (const element of products) {
    if(element.amount > max_element) {
        save_element = element
        max_element = element.amount
    }
}

console.log(`${save_element.name} - ${max_element}`)

console.log("=====TÌM THEO ID=====")

for (const element of products) {
    if(element.id == 3) {
        console.log(`${element.name} - ${element.price} - ${element.category} - ${element.amount}`)
    }
}

console.log("=====ELECTRONICS=====")

for (const element of products) {
    if(element.category == "electronics") {
        console.log(`${element.name}`)
    }
}

console.log("=====THỐNG KÊ CATEGORY=====")

let count_electronics = 0, count_books = 0, count_accessories = 0

for (const element of products) {
    if(element.category == "electronics") {
        count_electronics++
    }

    if(element.category == "book") {
        count_books++
    }

    if(element.category == "accessory") {
        count_accessories++
    }
}

console.log(`electronics ${count_electronics}`)
console.log(`book ${count_books}`)
console.log(`accessory ${count_accessories}`)

console.log("=====PHÂN LOẠI=====")

for (const element of products) {
    if(element.price >= 1000) {
        console.log(`${element.name} -> Cao cấp`)
        continue
    }

    if(element.price >= 100) {
        console.log(`${element.name} -> Trung bình`)
        continue
    }

    if(element.price < 100) {
        console.log(`${element.name} -> Giá rẻ`)
        continue
    }
}


