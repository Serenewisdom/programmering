const btn = document.getElementById("btn")
const textEl = document.getElementById("texten")

const users = [
	{ id: 1, name: "Ali" },
	{ id: 2, name: "Sara" },
]

const sokid = (id, lista) => {
	try {
		const hittad = lista.find(item => {
			return id === item.id
		})

		if (!hittad) {
			textEl.textContent = "Användare hittades inte"
			throw new Error("Användare hittades inte")
		}

		textEl.textContent = hittad.name

		return hittad.name
	} catch (error) {
		return error.message
	}
}

btn.addEventListener("click", () => {
	const inputEl = Number(document.getElementById("inputID").value)

	const hittadUser = sokid(inputEl, users)

	console.log(hittadUser)
})
