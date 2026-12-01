const products = [
    { id: 1, name: 'Tangentbord', price: 499, category: 'Datortillbehör', inStock: true },
    { id: 2, name: 'Datormus', price: 249, category: 'Datortillbehör', inStock: true },
    { id: 3, name: 'Skärm 27"', price: 2999, category: 'Skärmar', inStock: false },
    { id: 4, name: 'Hörlurar', price: 899, category: 'Ljud', inStock: true },
    { id: 5, name: 'Webbkamera', price: 649, category: 'Datortillbehör', inStock: false },
    { id: 6, name: 'USB-C-kabel', price: 129, category: 'Kablar', inStock: true },
    { id: 7, name: 'Högtalare', price: 1199, category: 'Ljud', inStock: false },
    { id: 8, name: 'Musmatta', price: 99, category: 'Datortillbehör', inStock: true }
]

const checkStock = items => 
    new Promise ((resolve, reject) => {
    setTimeout(() => {
const available = items.filter(item => item.inStock)
    if (available.length === 0){
        return reject(new Error("All items sold out"))
    }
    resolve(available)
    }, 3000)
})

const runStockCheck = async () => {
    try {
        const availableItems = await checkStock(products)
        console.log("In the promise", availableItems)
    } catch (error) {
        console.log("Nothing in stock")
    }
}

runStockCheck()