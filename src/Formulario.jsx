import './estilos/formulario.css'

export default function Formulario () {
    return (
        <div class="row justify-content-center">
            <div class="col-md-5">
            <form class="p-4 shadow rounded bg-light" >
                <h5 class="mb-3">Iniciar sesión</h5>
                <input type="email" class="form-control mb-3" placeholder="Correo electrónico"/>
                <input type="password" class="form-control mb-3" placeholder="Contraseña"/>
                <button class="btn btn-dark w-100">Entrar</button>
                <p id="recuperar-contraseña" class="mt-2">Haz olvidado tu contraseña?</p>
            </form>
            </div>
            <div class="col-md-5">
            <form class="p-4 shadow rounded bg-light">
                <h5 class="mb-3">Crear cuenta</h5>
                <input type="text" class="form-control mb-3" placeholder="Nombre completo"/>
                <input type="email" class="form-control mb-3" placeholder="Correo electrónico"/>
                <input type="password" class="form-control mb-3" placeholder="Contraseña"/>
                <button class="btn btn-outline-dark w-100">Registrarse</button>
            </form>
            </div>
        </div>
    )
}