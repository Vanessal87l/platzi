import axios from 'axios';
import { useEffect, useState } from 'react';

export default function PostQilw() {
    const [product, setProduct] = useState([]);
    const [form, setForm] = useState({
        title: '',
        price: '',
        desc: '',
    });

    const fetchProduct = () => {
        axios.get('https://api.escuelajs.co/api/v1/products')
            .then((res) => setProduct(res.data))
            .catch((err) => console.log("Get error:", err));
    };

    useEffect(() => {
        fetchProduct();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post('https://api.escuelajs.co/api/v1/products', {
            title: form.title,
            price: Number(form.price),
            description: form.desc,
            categoryId: 1,
            images: ["https://placeimg.com/640/480/any"]
        })
            .then((res) => {
                console.log("Post okey:", res.data);

                setProduct((prev) => [res.data, ...prev]);

                setForm({
                    title: '',
                    price: '',
                    desc: ''
                });
            })
            .catch((err) => console.log("Post error:", err));
    };

    return (
        <div className='p-8'>
            <h1 className='font-bold text-2xl mb-4'>Products</h1>

            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <input
                    type="text"
                    placeholder='Title'
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className='p-2 border w-[400px]'
                />

                <input
                    type="number"
                    placeholder='Price'
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className='p-2 border w-[400px]'
                />

                <input
                    type="text"
                    placeholder='Description'
                    value={form.desc}
                    onChange={(e) => setForm({ ...form, desc: e.target.value })}
                    className='p-2 border w-[400px]'
                />

                <button type="submit" className='bg-blue-500 text-white p-2 rounded w-[400px]'>
                    Add Product
                </button>
            </form>

            <div className='grid grid-cols-3 gap-4 mt-8'>
                {product.slice(0, 30).map((p) => (
                    <div key={p.id} className='border p-4'>
                        <h3 className='font-bold mt-4'>{p.title}</h3>
                        <p className='text-gray-600'>${p.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
