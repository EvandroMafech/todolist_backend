const buttons = document.querySelectorAll(".buttons")
const inputs = {
    get: document.getElementById("input_get"),
    post: document.getElementById("input_post"),
    put: document.getElementById("input_put"),
    putId: document.getElementById("input_put_id"),
    delete: document.getElementById("input_delete"),
}

buttons.forEach(btn => {
    btn.addEventListener("click",(event) => {
    event.preventDefault()
    const id = event.target.id    
    sendToServer(id)
    })
})

const sendToServer = async (id) => {

    switch(id) {
        case "get": get(); break;
        case "post": post(); break;
        case "put": put(); break;
        case "delete": del(); break;
    }
}

const get = async () => {

        const inputValue = inputs.get.value    
        const get = await fetch(`${inputValue}`)
        const result = await get.json()
        console.log(result)
}
const post = async () => {

        const inputValue = inputs.post.value    
        const post = await fetch(`http://localhost:3333/tasks`,
            
        {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
             body: JSON.stringify({title: inputValue}),
        })
        const result = await post.json()

        console.log(result)
}
const put = async () => {

        const inputValue = inputs.put.value
        const inputIdValue = inputs.putId.value    
        const put = await fetch(`http://localhost:3333/tasks/${inputIdValue}`,
            
        {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
             body: JSON.stringify({title: inputValue, status: "concluido"}),
        })

        const result = await put.json()
        console.log(result.msg)
}
const del = async () => {

        const inputValue = inputs.delete.value.toString()
        const del = await fetch(`http://localhost:3333/tasks/${inputValue}`,
            
        {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
            }
        })

    
        console.log("Operação realizada com sucesso")
}
