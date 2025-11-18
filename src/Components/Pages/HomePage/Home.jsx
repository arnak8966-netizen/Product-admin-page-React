import { useEffect, useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Home.css';
import { Button } from 'bootstrap';

function Home({ isAdmin }) {
    const [products, setProducts] = useState([]);
    const [basket, setBasket] = useState(false);
    const [buy, setBuy] = useState([]);


    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => setProducts(data.products));
    }, []);

    const handleBuy = (product) => {
        setBuy([...buy, product]);
    };


    const handleDelet = (productToDelete) => {
        setBuy(prev => prev.filter(product => product.title !== productToDelete.title));
    };

    const handleDelete = (productToDelete) => {
        setProducts(prev => prev.filter(product => product.title !== productToDelete.title))
    };

    

    return (
        <div className="homeIt">
            <div className="basket">
                <i
                    className="bi bi-cart-check"
                    onClick={() => setBasket(true)}
                ></i>

                {basket && (
                    <div className="basketContext">
                        <div className="exitBtn" onClick={() => setBasket(false)}>
                            <i
                                className="bi bi-box-arrow-left"
                            ></i>
                        </div>
                        {buy.length !== 0 ? (
                            buy.map((el, index) => (
                                <div className="basketItem" key={index}>
                                    <img src={el.thumbnail} alt={el.title} />
                                    <h5>{el.title}</h5>
                                    <p>{el.price} $</p>
                                    <button className='delete' onClick={() => handleDelet(el)}>Delete Product</button>
                                </div>
                            ))
                        ) : (
                            <p>Your basket is empty 🛒</p>
                        )}

                    </div>
                )}
            </div>

            <div className="home">
                <div className="products">
                    {products.map((el, index) => (
                        <div className="productItem" key={index}>
                            <div className="card">
                                <img src={el.thumbnail} alt={el.title} />
                                <h5>{el.brand}</h5>
                                <p>{el.price} $</p>
                                <button className="addBasket" onClick={() => handleBuy(el)}>
                                    Buy <i className="bi bi-bag-plus"></i>
                                </button>
                                {isAdmin && <button className='delProduct' onClick={() => handleDelete(el)}>Delete Product</button>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
