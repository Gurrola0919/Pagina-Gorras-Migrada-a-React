export default function Contacto () {
    return (
        <>
            <section class="mt-5">
                <div class="container col-md-8">
                    <div class="card .bg-light-subtle shadow-lg p-4">
                    <h2 class="text-center mb-4">Contáctanos</h2>
                
                    <form>
                        <div class="mb-3">
                        <label for="correo" class="form-label text-dark">Correo electrónico</label>
                        <div class="input-group">
                            <input type="email" class="form-control bg-transparent text-light border-secondary" id="correo" placeholder="nombre@ejemplo.com"/>
                        </div>
                        </div>

                        <div class="mb-3">
                        <label for="asunto" class="form-label text-dark">Asunto</label>
                        <input type="text" class="form-control bg-transparent text-light border-secondary" id="asunto" placeholder="Ej. Qué tipo de gorra me queda"/>
                        </div>

                        <div class="mb-3">
                        <label for="mensaje" class="form-label text-dark">Mensaje</label>
                        <textarea class="form-control bg-transparent text-light border-secondary" id="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..."></textarea>
                        </div>

                        <button type="submit" class="btn btn-dark w-100 fw-bold mt-3">Enviar Mensaje</button>
                    </form>
                    </div>
                </div>
            </section>
        </>
    )
}