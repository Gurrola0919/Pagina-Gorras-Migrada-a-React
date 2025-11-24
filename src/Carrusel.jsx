export default function Carrusel () {
    return (
        <>
            <div id="carouselGorras" className="carousel slide ms-3 me-3 mt-3" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item">
                    <img src="/img/gorra-carrusel3.jpg" className="d-block w-100" alt="Gorra 3" />
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Tu estilo, tu gorra</h5>
                        <p>Encuentra la que va contigo</p>
                    </div>
                    </div>
                    <div className="carousel-item active">
                    <img src="/img/gorra-carrusel1.jpg" className="d-block w-100" alt="Gorra 1" />
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Ediciones limitadas</h5>
                        <p>Modelos únicos para destacar</p>
                    </div>
                    </div>
                    <div className="carousel-item">
                    <img src="/img/gorra-carrusel2.jpg" className="d-block w-100" alt="Gorra 2" />
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Gorras casuales</h5>
                        <p>Comodidad y estilo para tu día a día</p>
                    </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselGorras" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselGorras" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
                </div>
        </>
    )
}