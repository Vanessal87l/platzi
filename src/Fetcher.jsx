import { useEffect, useState } from "react";
import { api } from "./api";
export default function FetcherData() {
    const [products, setProducts] = useState([]);
    const [users, setUsers] = useState([]);
    useEffect(() => {
        api.get("/products")
            .then((res) => setProducts(res.data))
            .catch((err) => console.log("Error: ", err));
    }, []);

    useEffect(() => {
        api.get("/users")
            .then((res) => setUsers(res.data))
            .catch((err) => console.log(err));
    }, [])
    return (
        <div className=" flex flex-col gap-4 p-5">

            <div >
                <h1 className="text-xl font-mono mb-4 ">Products</h1>
                <div className="grid grid-cols-3 gap-4">
                    {products.map((product) => (
                        <div key={product.id} className="p-5 border rounded-2xl bg-white/20">
                            <img src={product.images?.[0]} alt="" className="h-30 w-[390px] object-cover rounded-lg" />
                            <h2 className=" mt-2">{product.title}</h2>
                            <p className="">${product.price}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex text-xl gap-4">
                <h1>Categories</h1>
                <div className="flex text-xl flex-col gap-4">{users.map((user) => (
                    <>
                        <h2>{user.email}</h2>
                        <p>{user.name}</p></>
                ))}</div>
            </div>

        </div>
    )
}

