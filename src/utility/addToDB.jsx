const getStoreBook = ()=> {
    const storedBookStr = localStorage.getItem("readlist")

    if (storedBookStr) {
        const storedBookData = JSON.parse(storedBookStr)
        return storedBookData
    } else {
        return [];
    }
}

const addToStoreDB = (id)=>{
    const storedBookData = getStoreBook()

    if (storedBookData.includes(id)) {
        alert("This Book is Already Exist.")
    } else {
        storedBookData.push(id)
        const data = JSON.stringify(storedBookData)
        localStorage.setItem("readlist", data)
    }
}

export {getStoreBook, addToStoreDB} ;