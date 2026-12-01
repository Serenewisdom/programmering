/* fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(json => console.log(json)) */

const fetchPosts = async () => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")

if (res.status === 404) {
    return {
        status: res.status,
        message: "404, page not found, error loading data"
    }
}

        if (!res.ok) {
            throw new Error ("not ok")
        }

        const data = await res.json()
        console.log(data)
    } catch (error) {
        console.log(error.message)
    }
}

fetchPosts()