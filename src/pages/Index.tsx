import React from 'react'
import BasicComponent from '../practice/foundational-react/BasicComponent'
import CheckBoxComponent from '../practice/intermediate-react/conditional-list-rendering/CheckBox'
import ApiPlayground from '../practice/intermediate-react/lifecycle-method-hooks/ApiPlayground'
import PasswordInput from '../practice/intermediate-react/lifecycle-method-hooks/PasswordInput'
import Mapping from '../practice/intermediate-react/Mapping'
import SButton from '../practice/intermediate-react/css-styling/SButton'
import SCard from '../practice/intermediate-react/css-styling/SCard'
import { CartContext } from '../practice/advanced-react/CartContext'
import { Link } from 'react-router'

interface ICart {
    name: string
    price: number
    imageSrc?: string
}

const products: ICart[] = [
    {
        name: 'Gucci Bag',
        price: 1200.00,
        imageSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk39XkZRTODftzkKQg6jpU17_BvmmnsOAEMd-K_nYmIw&s=10',
    },
    {
        name: 'Gucci Belt',
        price: 450.00,
        imageSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk39XkZRTODftzkKQg6jpU17_BvmmnsOAEMd-K_nYmIw&s=10',
    },
    {
        name: 'Gucci Shoes',
        price: 890.00,
        imageSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk39XkZRTODftzkKQg6jpU17_BvmmnsOAEMd-K_nYmIw&s=10',
    },
]

const Index = () => {
    const [showDadApi, setShowDadApi] = React.useState(false)
    const [showCatApi, setShowCatApi] = React.useState(false)
    const { cart, dispatch } = React.useContext(CartContext)

    const total = cart.reduce((sum, item) => sum + item.price, 0)

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 p-4 md:p-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Learning Session</h1>
                <p className="text-gray-600 mt-2">Contoh komponen dan fitur React yang sudah dipelajari</p>
            </header>

            {/* Demo komponen dasar */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    Komponen Dasar
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <BasicComponent nama="Bayu" />
                    <CheckBoxComponent
                        className="px-4 py-2"
                        checked={false}
                        notes='ini adalah contoh'
                        name="combo1"
                        isTodos={true}
                    />
                    <Mapping
                        todosData={[
                            { id: 1, text: 'Belajar React', completed: false },
                            { id: 2, text: 'Belajar TypeScript', completed: true },
                            { id: 3, text: 'Belajar Tailwind CSS', completed: false },
                        ]}
                    />
                </div>
            </section>

            {/* Password Input */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    Password Input
                </h2>
                <PasswordInput />
            </section>

            {/* API Demo (Dad jokes & Cat facts) */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    API Playground
                </h2>
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <button
                            className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded"
                            onClick={() => setShowDadApi(!showDadApi)}
                        >
                            {showDadApi ? 'Thats Enough Dad' : 'Show Me Jokes Dad'}
                        </button>
                    </div>
                    {showDadApi && <ApiPlayground />}

                    <div className="flex items-center gap-2">
                        <button
                            className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded"
                            onClick={() => setShowCatApi(!showCatApi)}
                        >
                            {showCatApi ? 'Thats Enough' : 'Give me cat fact'}
                        </button>
                    </div>
                    {showCatApi && <ApiPlayground url="https://catfact.ninja/fact" />}
                </div>
            </section>

            {/* Navigasi halaman */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    Navigasi Halaman
                </h2>
                <div className="flex flex-wrap gap-2">
                    <Link to="/form" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Form Page
                    </Link>
                    <Link to="/login" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Login Page
                    </Link>
                    <Link to="/about" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to About Page
                    </Link>
                    <Link to="/callback" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Callback Page
                    </Link>
                    <Link to="/lazy-loading" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Chart Page
                    </Link>
                    <Link to="/buggy-component" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Buggy Component
                    </Link>
                    <Link to="/hoc" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to HoC Page
                    </Link>
                    <Link to="/redux" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Redux Page
                    </Link>
                    <Link to="/redux-toolkit" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Redux Toolkit Page
                    </Link>
                    <Link to="/rtk-query" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to RTK Query Page
                    </Link>
                    <Link to="/products" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Hooks Page
                    </Link>
                    <Link to="/react-query" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to React Query Page
                    </Link>
                    <Link to="/swr" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to SWR Page
                    </Link>
                    <Link to="/zustand" className="text-blue-500 underline font-medium text-sm px-3 py-1 hover:bg-blue-50 rounded">
                        Go to Zustand Page
                    </Link>
                </div>
            </section>

            {/* SButton variant showcase */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    SButton Variants
                </h2>
                <div className="flex flex-wrap gap-2 items-center">
                    <SButton size="small" className="rounded">Small</SButton>
                    <SButton className="rounded">Medium</SButton>
                    <SButton size="large" className="rounded">Large</SButton>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 items-center">
                    <SButton variant="primary" className="rounded">Primary</SButton>
                    <SButton variant="secondary" className="rounded">Secondary</SButton>
                    <SButton variant="tertiary" className="rounded">Tertiary</SButton>
                    <SButton variant="danger" className="rounded">Danger</SButton>
                </div>
            </section>

            {/* Produk & Cart */}
            <section className="mb-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-1">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full" />
                            Produk
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {products.map((product) => (
                                <SCard
                                    key={product.name}
                                    imageSrc={product.imageSrc}
                                    title={product.name}
                                    subtitle={`$${product.price.toFixed(2)}`}
                                    onClick={() =>
                                        dispatch({
                                            type: 'ADD_ITEM',
                                            payload: { name: product.name, price: product.price },
                                        })
                                    }
                                >
                                    <button
                                        className="w-full mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            dispatch({
                                                type: 'ADD_ITEM',
                                                payload: { name: product.name, price: product.price },
                                            })
                                        }}
                                    >
                                        Add to Cart
                                    </button>
                                </SCard>
                            ))}
                        </div>
                    </div>

                    <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l pl-0 lg:pl-6 pt-4 lg:pt-0">
                        <h3 className="text-lg font-bold mb-4">Cart ({cart.length} items)</h3>
                        {cart.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">Your cart is empty</p>
                        ) : (
                            <div className="space-y-3">
                                {cart.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-100"
                                    >
                                        <span className="text-sm">{item.name}</span>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-sm">${item.price.toFixed(2)}</span>
                                            <button
                                                onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: index })}
                                                className="text-red-500 hover:text-red-700 text-sm font-medium"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                <div className="mt-2 pt-2 border-t flex justify-between items-center font-bold text-lg">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <div className="mt-8 flex justify-center">
                <Link to="/checkout" className="bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    )
}

export default Index