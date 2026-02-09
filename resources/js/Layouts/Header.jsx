import {Link, usePage} from "@inertiajs/react";

export default function Header({setOpenLogin}) {
    const user = usePage().props.auth.user
    //JavaScript

    return (
        <>
            <header className="h-header bg-header flex justify-between p-5">
                <h1 className="text-4xl text-blue-900 flex flex-row items-center">PRUEBA DE REACT</h1>
                {user?(
                    // Si estoy autenticado
                    <div className="flex flex-row justify-start items-center p-5 gap-2">
                        <p>Hola {user.name}</p>
                        <Link href='logout' method="post">
                            <button type="submit" className="btn btn-primary btn-glass">Logout</button>
                        </Link>
                    </div>
                ):(
                    <div className="flex flex-row justify-start items-center p-5 gap-2">
                        <button onClick={setOpenLogin} className="btn btn-sm btn-primary btn-glass">Login</button>
                        <Link href="register">
                            <button className="btn btn-sm btn-primary btn-glass">Register</button>
                        </Link>
                    </div>
                )}
            </header>
        </>
    );
}
