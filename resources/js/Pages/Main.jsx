import {Link, usePage} from "@inertiajs/react";
import Layout from "@/Layouts/Layout.jsx";
import Modal from "@/Components/Modal.jsx";
import {useState} from "react";
import Login from "@/Pages/Auth/Login.jsx";

export default function Main() {
    //JavaScript
    const user = usePage().props.auth.user;
    const [showLogin, setShowLogin] = useState(false);
    const openLogin = () => setShowLogin(true);
    const closeLogin = () => setShowLogin(false);
    return (
        <Layout setOpenLogin={openLogin}>
            {user?(
                // Si estoy autenticado
                <>
                    <h2 className="mb-6 px-6 text-3xl font-bold">
                        Funcionalidades del proyecto
                    </h2>
                    <div className="card bg-base-100 w-96 shadow-sm">
                        <figure>
                            <img
                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                alt="Shoes" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Cronómetro básico</h2>
                            <div className="card-actions justify-end">
                                <Link as="button" href="crono" className="btn btn-primary">Ver cronómetro</Link>
                            </div>
                        </div>
                    </div>
                </>
            ):(
                // Si no estoy autenticado
                <>
                    <div
                        className="hero min-h-full"
                        style={{
                            backgroundImage:
                                "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                        }}
                    >
                        <div className="hero-overlay"></div>
                        <div className="hero-content text-neutral-content text-center">
                            <div className="max-w-md">
                                <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                                <p className="mb-5">
                                    Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                                    quasi. In deleniti eaque aut repudiandae et a id nisi.
                                </p>
                                <button className="btn btn-primary">Get Started</button>
                            </div>
                        </div>
                    </div>
                </>
            )}
            <Modal show={showLogin} onClose={closeLogin}>
                <Login onSuccess={closeLogin}/>
            </Modal>
        </Layout>
    );
}
