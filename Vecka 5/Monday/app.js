//Exercise 2

const parseUserData = (jsonString) => {
    try {
        return JSON.parse(jsonString)
    } catch (error) {
        console.error("Failed to parse JSON:", error.message)
        return null
    } finally {
        console.log("JSON parsing finished.")
    }
}

parseUserData()

//Exercise 3

const divide = (a,b) => {
    if (typeof a!=='number' || typeof b !== 'number') {
        throw new TypeError("Both arguments must be numbers!")
    }
    else if (b === 0) {
        throw new TypeError("Cannot divide by zero!")
    }
    else {
        return a/b
    }
}

try {
    const result = divide(10, 0)
    console.log(`Result:`, result)
} catch (error) {
    console.error("Failed to calulate:", error.message, `[${error.name}] ${error.message}`)
} finally {
    console.log("The calculation is done.")
}