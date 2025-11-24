export default function CardsSection({ titulo, items }) {
  return (
    <section className="container my-5">
      <h2 className="text-center mb-4">{titulo}</h2>

      <div className="row g-4">
        {items.map((item, i) => (
          <div key={i} className="col-md-3">
            <div className="card h-100 shadow">
              <img src={`/img/${item.img}`} className="card-img-top" alt={item.titulo} />

              <div className="card-body text-center">
                <h5 className="card-title">{item.titulo}</h5>
                <p className="card-text">{item.precio}</p>
                <a href="#" className="btn btn-dark">Agregar al carrito</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
