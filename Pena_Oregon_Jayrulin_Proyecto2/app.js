
function PinkBlossom() {
    const [cantidad, setCantidad] = React.useState("");
    const [producto, setProducto] = React.useState("");
    const [mensaje, setMensaje] = React.useState("");
    const [tipoMensaje, setTipoMensaje] = React.useState("");
    const [guardando, setGuardando] = React.useState(false);

    const guardarRegistro = async (e) => {
        e.preventDefault();

        if (!/^\d+$/.test(cantidad.trim()) || Number(cantidad) <= 0) {
            setMensaje("Dato erróneo, ingrese un número");
            setTipoMensaje("error");
            return;
        }

        if (producto.trim().length < 5) {
            setMensaje("El texto debe contener al menos 5 caracteres");
            setTipoMensaje("error");
            return;
        }

        setGuardando(true);
        setMensaje("");

        try {
            await window.authReady;

            await window.database.ref("Pena_Oregon_Jayrulin").push({
                cantidad: Number(cantidad),
                producto: producto.trim(),
                fecha: new Date().toISOString()
            });

            setCantidad("");
            setProducto("");
            setMensaje("¡Registro guardado correctamente! ♡");
            setTipoMensaje("exito");
        } catch (error) {
            console.error("Error al guardar:", error);
            setMensaje("No se pudo guardar el registro. Revise Firebase.");
            setTipoMensaje("error");
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div className="contenedor">
            <header className="encabezado">
                <h1 className="logo">🎀 Pink Blossom <span>♡</span></h1>
                <p className="subtitulo">Un espacio bonito para organizar tus registros ♡</p>
                <div className="decoracion">✿ ❀ ✿</div>
            </header>

            <main className="panel">
                <h2 className="titulo-panel">Registro de productos y servicios</h2>
                <p className="descripcion">Complete los siguientes datos para guardar su registro.</p>

                <form onSubmit={guardarRegistro}>
                    <div className="grupo-formulario">
                        <label htmlFor="cantidad">Cantidad</label>
                        <input
                            id="cantidad"
                            type="text"
                            inputMode="numeric"
                            placeholder="Ingrese una cantidad"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value.replace(/\D/g, ""))}
                        />
                    </div>

                    <div className="grupo-formulario">
                        <label htmlFor="producto">Nombre del producto o servicio</label>
                        <input
                            id="producto"
                            type="text"
                            placeholder="Ejemplo: Crema hidratante"
                            value={producto}
                            onChange={(e) => setProducto(e.target.value)}
                        />
                    </div>

                    <button className="boton" type="submit" disabled={guardando}>
                        {guardando ? "Guardando..." : "Aceptar ♡"}
                    </button>

                    {mensaje && (
                        <p className={`mensaje ${tipoMensaje}`}>
                            {mensaje}
                        </p>
                    )}
                </form>
            </main>

            <footer className="pie">
                Hecho con amor ♡ Pink Blossom © 2026
                <br />
                Jayrulin Peña Oregón
            </footer>
        </div>
    );
}

console.log("Jayrulin Peña Oregón");

ReactDOM.createRoot(document.getElementById("root")).render(<PinkBlossom />);
