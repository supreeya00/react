import { useState } from 'react'

export default function HeaderText ({ title , txtSize } : { title : string , txtSize : string }) {
    //const title: string = "CS-MJU"
    //const [count, setCount] = useState(0)

    return (
        <>
            <h1 style={{ fontSize: `${count + 20}px` }} className={status ? "green-txt" : "red-txt"}>{name}</h1>
        </>
    )
}
